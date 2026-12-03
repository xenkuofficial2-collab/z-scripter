pass






import collections as _zsr_collections
import io as _zsr_io
import math as _zsr_math
import struct as _zsr_struct
import sys as _zsr_sys
import types as _zsr_types
import unicodedata as _zsr_unicode_data
import zlib as _zsr_zlib



_ZSR_MAX_SHAPED_SIZE = 512.0

_ZSR_SCREEN_FILTER = None

_ZSR_VIEW_MODES = ("fit", "fill", "stretch", "original")


def _zsr_view_size(mode, pwidth, pheight, vwidth, vheight):
    pass




    if mode == "stretch":
        return (max(int(pwidth), 1), max(int(pheight), 1))
    if mode == "original":
        return (max(int(vwidth), 1), max(int(vheight), 1))
    horizontal = 1.0 * pwidth / vwidth
    vertical = 1.0 * pheight / vheight
    ratio = max(horizontal, vertical) if mode == "fill" else min(horizontal, vertical)
    return (max(int(vwidth * ratio), 1), max(int(vheight * ratio), 1))


def _zsr_draws_at_one_scale(renpy):
    pass







    draw = getattr(getattr(renpy, "display", None), "draw", None)
    if draw is not None:
        return not hasattr(draw, "drawable_viewport")
    return tuple(getattr(renpy, "version_tuple", (0,))[:2]) < (7, 4)










_ZSR_FSR_EASU = "zscripter.fsr_easu"
_ZSR_FSR_RCAS = "zscripter.fsr_rcas"

_ZSR_FSR_SHARPNESS = 0.87055056

_ZSR_FSR_PRECISION = """
#ifndef ZS_FSR_HP
#if defined(GL_ES) && defined(GL_FRAGMENT_PRECISION_HIGH)
#define ZS_FSR_HP highp
#elif defined(GL_ES)
#define ZS_FSR_HP mediump
#else
#define ZS_FSR_HP
#endif
#endif
"""

_ZSR_FSR_VERTEX_PRECISION = _ZSR_FSR_PRECISION + """
#if __VERSION__ >= 300
out ZS_FSR_HP vec2 v_zs_fsr_pos;
out ZS_FSR_HP vec2 v_zs_fsr_size;
#else
varying ZS_FSR_HP vec2 v_zs_fsr_pos;
varying ZS_FSR_HP vec2 v_zs_fsr_size;
#endif
"""

_ZSR_FSR_FRAGMENT_PRECISION = _ZSR_FSR_PRECISION + """
#if __VERSION__ >= 300
in ZS_FSR_HP vec2 v_zs_fsr_pos;
in ZS_FSR_HP vec2 v_zs_fsr_size;
#else
varying ZS_FSR_HP vec2 v_zs_fsr_pos;
varying ZS_FSR_HP vec2 v_zs_fsr_size;
#endif
#if defined(GL_ES) && defined(GL_FRAGMENT_PRECISION_HIGH)
precision highp float;
#endif
"""

_ZSR_FSR_EASU_FUNCTIONS = _ZSR_FSR_FRAGMENT_PRECISION + """
vec4 zs_fsr_fetch(sampler2D tex, vec2 p, vec2 size) {
    p = clamp(p, vec2(0.0), size - 1.0);
    return texture2D(tex, (p + 0.5) / size);
}
float zs_fsr_luma(vec4 c) { return c.b * 0.5 + (c.r * 0.5 + c.g); }
void zs_fsr_easu_set(inout vec2 dir, inout float len, float w,
                     float lA, float lB, float lC, float lD, float lE) {
    float lenX = max(abs(lD - lC), abs(lC - lB));
    lenX = 1.0 / max(lenX, 1.0 / 65536.0);
    float dirX = lD - lB;
    dir.x += dirX * w;
    lenX = clamp(abs(dirX) * lenX, 0.0, 1.0);
    lenX *= lenX;
    len += lenX * w;
    float lenY = max(abs(lE - lC), abs(lC - lA));
    lenY = 1.0 / max(lenY, 1.0 / 65536.0);
    float dirY = lE - lA;
    dir.y += dirY * w;
    lenY = clamp(abs(dirY) * lenY, 0.0, 1.0);
    lenY *= lenY;
    len += lenY * w;
}
void zs_fsr_easu_tap(inout vec3 aC, inout float aW, vec2 off, vec2 dir, vec2 len,
                     float lob, float clp, vec3 c) {
    vec2 v = vec2(off.x * dir.x + off.y * dir.y, off.x * (-dir.y) + off.y * dir.x) * len;
    float d2 = min(v.x * v.x + v.y * v.y, clp);
    float wB = 2.0 / 5.0 * d2 - 1.0;
    float wA = lob * d2 - 1.0;
    wB *= wB;
    wA *= wA;
    wB = 25.0 / 16.0 * wB - (25.0 / 16.0 - 1.0);
    float w = wB * wA;
    aC += c * w;
    aW += w;
}
vec4 zs_fsr_easu(sampler2D tex, vec2 pos, vec2 size) {
    vec2 pp = pos - 0.5;
    vec2 o = floor(pp);
    pp -= o;
    vec4 b = zs_fsr_fetch(tex, o + vec2(0.0, -1.0), size);
    vec4 c = zs_fsr_fetch(tex, o + vec2(1.0, -1.0), size);
    vec4 e = zs_fsr_fetch(tex, o + vec2(-1.0, 0.0), size);
    vec4 f = zs_fsr_fetch(tex, o, size);
    vec4 g = zs_fsr_fetch(tex, o + vec2(1.0, 0.0), size);
    vec4 h = zs_fsr_fetch(tex, o + vec2(2.0, 0.0), size);
    vec4 i = zs_fsr_fetch(tex, o + vec2(-1.0, 1.0), size);
    vec4 j = zs_fsr_fetch(tex, o + vec2(0.0, 1.0), size);
    vec4 k = zs_fsr_fetch(tex, o + vec2(1.0, 1.0), size);
    vec4 l = zs_fsr_fetch(tex, o + vec2(2.0, 1.0), size);
    vec4 n = zs_fsr_fetch(tex, o + vec2(0.0, 2.0), size);
    vec4 oo = zs_fsr_fetch(tex, o + vec2(1.0, 2.0), size);
    float bL = zs_fsr_luma(b), cL = zs_fsr_luma(c), eL = zs_fsr_luma(e);
    float fL = zs_fsr_luma(f), gL = zs_fsr_luma(g), hL = zs_fsr_luma(h);
    float iL = zs_fsr_luma(i), jL = zs_fsr_luma(j), kL = zs_fsr_luma(k);
    float lL = zs_fsr_luma(l), nL = zs_fsr_luma(n), oL = zs_fsr_luma(oo);
    vec2 dir = vec2(0.0);
    float len = 0.0;
    zs_fsr_easu_set(dir, len, (1.0 - pp.x) * (1.0 - pp.y), bL, eL, fL, gL, jL);
    zs_fsr_easu_set(dir, len, pp.x * (1.0 - pp.y), cL, fL, gL, hL, kL);
    zs_fsr_easu_set(dir, len, (1.0 - pp.x) * pp.y, fL, iL, jL, kL, nL);
    zs_fsr_easu_set(dir, len, pp.x * pp.y, gL, jL, kL, lL, oL);
    vec2 dir2 = dir * dir;
    float dirR = dir2.x + dir2.y;
    bool zro = dirR < 1.0 / 32768.0;
    dirR = zro ? 1.0 : inversesqrt(dirR);
    dir.x = zro ? 1.0 : dir.x;
    dir *= dirR;
    len = len * 0.5;
    len *= len;
    float stretch = (dir.x * dir.x + dir.y * dir.y) / max(abs(dir.x), abs(dir.y));
    vec2 len2 = vec2(1.0 + (stretch - 1.0) * len, 1.0 - 0.5 * len);
    float lob = 0.5 + ((1.0 / 4.0 - 0.04) - 0.5) * len;
    float clp = 1.0 / lob;
    vec3 aC = vec3(0.0);
    float aW = 0.0;
    zs_fsr_easu_tap(aC, aW, vec2(0.0, -1.0) - pp, dir, len2, lob, clp, b.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(1.0, -1.0) - pp, dir, len2, lob, clp, c.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(-1.0, 1.0) - pp, dir, len2, lob, clp, i.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(0.0, 1.0) - pp, dir, len2, lob, clp, j.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(0.0, 0.0) - pp, dir, len2, lob, clp, f.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(-1.0, 0.0) - pp, dir, len2, lob, clp, e.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(1.0, 1.0) - pp, dir, len2, lob, clp, k.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(2.0, 1.0) - pp, dir, len2, lob, clp, l.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(2.0, 0.0) - pp, dir, len2, lob, clp, h.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(1.0, 0.0) - pp, dir, len2, lob, clp, g.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(1.0, 2.0) - pp, dir, len2, lob, clp, oo.rgb);
    zs_fsr_easu_tap(aC, aW, vec2(0.0, 2.0) - pp, dir, len2, lob, clp, n.rgb);
    vec3 min4 = min(min(f.rgb, g.rgb), min(j.rgb, k.rgb));
    vec3 max4 = max(max(f.rgb, g.rgb), max(j.rgb, k.rgb));
    // Ren'Py colors are premultiplied. Alpha is bilinear, so an opaque
    // screen stays opaque, and color never goes above alpha.
    float alpha = mix(mix(f.a, g.a, pp.x), mix(j.a, k.a, pp.x), pp.y);
    return vec4(min(min(max4, max(min4, aC / aW)), vec3(alpha)), alpha);
}
"""

_ZSR_FSR_RCAS_FUNCTIONS = _ZSR_FSR_FRAGMENT_PRECISION + """
vec4 zs_fsr_up(sampler2D tex, vec2 p, vec2 size) {
    p = clamp(p, vec2(0.0), size - 1.0);
    return texture2D(tex, (p + 0.5) / size);
}
vec4 zs_fsr_rcas(sampler2D tex, vec2 pos, vec2 size, float sharpness) {
    vec2 q = floor(pos);
    vec3 b = zs_fsr_up(tex, q + vec2(0.0, -1.0), size).rgb;
    vec3 d = zs_fsr_up(tex, q + vec2(-1.0, 0.0), size).rgb;
    vec4 center = zs_fsr_up(tex, q, size);
    vec3 e = center.rgb;
    vec3 f = zs_fsr_up(tex, q + vec2(1.0, 0.0), size).rgb;
    vec3 h = zs_fsr_up(tex, q + vec2(0.0, 1.0), size).rgb;
    float bL = b.b * 0.5 + (b.r * 0.5 + b.g);
    float dL = d.b * 0.5 + (d.r * 0.5 + d.g);
    float eL = e.b * 0.5 + (e.r * 0.5 + e.g);
    float fL = f.b * 0.5 + (f.r * 0.5 + f.g);
    float hL = h.b * 0.5 + (h.r * 0.5 + h.g);
    float nz = 0.25 * bL + 0.25 * dL + 0.25 * fL + 0.25 * hL - eL;
    float range = max(max(max(bL, dL), max(eL, fL)), hL) - min(min(min(bL, dL), min(eL, fL)), hL);
    nz = clamp(abs(nz) / max(range, 1.0 / 65536.0), 0.0, 1.0);
    nz = -0.5 * nz + 1.0;
    vec3 mn4 = min(min(b, d), min(f, h));
    vec3 mx4 = max(max(b, d), max(f, h));
    vec3 hitMin = min(mn4, e) / max(4.0 * mx4, vec3(1.0 / 65536.0));
    vec3 hitMax = (1.0 - max(mx4, e)) / min(4.0 * mn4 - 4.0, vec3(-1.0 / 65536.0));
    vec3 lobeRGB = max(-hitMin, hitMax);
    float lobe = max(-(0.25 - 1.0 / 16.0), min(max(lobeRGB.r, max(lobeRGB.g, lobeRGB.b)), 0.0)) * sharpness;
    lobe *= nz;
    float rcpL = 1.0 / (4.0 * lobe + 1.0);
    vec3 color = clamp((lobe * (b + d + h + f) + e) * rcpL, 0.0, 1.0);
    return vec4(min(color, vec3(center.a)), center.a);
}
"""


def _zsr_register_fsr_shaders(renpy):
    pass
    cache = getattr(getattr(renpy, "gl2", None), "gl2shadercache", None)
    parts = getattr(cache, "shader_part", None)
    register = getattr(cache, "register_shader", None)
    if not isinstance(parts, dict) or not callable(register):
        raise RuntimeError("This Ren'Py renderer has no shader parts.")
    
    
    dialect = {"glsl": 100} if hasattr(cache, "GLSL_DIALECTS") else {}
    if _ZSR_FSR_EASU not in parts:
        register(_ZSR_FSR_EASU, variables="""
            uniform sampler2D tex0;
            uniform vec2 zs_fsr_easu_size;
            attribute vec2 a_tex_coord;
        """, vertex_functions=_ZSR_FSR_VERTEX_PRECISION, fragment_functions=_ZSR_FSR_EASU_FUNCTIONS,
            vertex_200="""
            v_zs_fsr_pos = a_tex_coord * zs_fsr_easu_size;
            v_zs_fsr_size = zs_fsr_easu_size;
        """, fragment_200="""
            gl_FragColor = zs_fsr_easu(tex0, v_zs_fsr_pos, v_zs_fsr_size);
        """, **dialect)
    if _ZSR_FSR_RCAS not in parts:
        register(_ZSR_FSR_RCAS, variables="""
            uniform sampler2D tex0;
            uniform vec2 zs_fsr_rcas_size;
            uniform float zs_fsr_sharpness;
            attribute vec2 a_tex_coord;
        """, vertex_functions=_ZSR_FSR_VERTEX_PRECISION, fragment_functions=_ZSR_FSR_RCAS_FUNCTIONS,
            vertex_200="""
            v_zs_fsr_pos = a_tex_coord * zs_fsr_rcas_size;
            v_zs_fsr_size = zs_fsr_rcas_size;
        """, fragment_200="""
            gl_FragColor = zs_fsr_rcas(tex0, v_zs_fsr_pos, v_zs_fsr_size, zs_fsr_sharpness);
        """, **dialect)


def _zsr_fsr_renderer(renpy):
    pass






    draw = getattr(getattr(renpy, "display", None), "draw", None)
    if draw is None or not str(getattr(type(draw), "__module__", "")).endswith("gl2draw"):
        return None
    if tuple(getattr(renpy, "version_tuple", (0,))[:2]) < (7, 5):
        return None
    config = getattr(renpy, "config", None)
    if config is not None and not getattr(config, "use_drawable_resolution", True):
        return None
    if getattr(draw, "virt_to_draw", None) is None:
        return None
    return draw


def _zsr_fsr_target_size(draw, width, height):
    pass




    target_width, target_height = draw.virt_to_draw.transform(width, height)
    target_width = max(int(round(target_width)), 1)
    target_height = max(int(round(target_height)), 1)
    loader = getattr(draw, "texture_loader", None)
    if (target_width > getattr(loader, "max_texture_width", target_width)
            or target_height > getattr(loader, "max_texture_height", target_height)):
        return None
    return target_width, target_height



_ZSR_MAX_FRAME_RATE_LIMIT = 1000


class _ZSRFramePacer(object):
    pass












    STEP = 0.001

    def __init__(self, clock, sleep, pump):
        self.clock = clock
        self.sleep = sleep
        self.pump = pump
        self.fps = 0
        self.next_due = None
        self.waiting = False

    def set_limit(self, fps):
        if fps != self.fps:
            self.fps = fps
            self.next_due = None

    def wait(self):
        pass
        
        if self.fps <= 0 or self.waiting or self.pump is None:
            return False
        interval = 1.0 / self.fps
        tolerance = min(0.004, interval / 4)
        now = self.clock()
        due = self.next_due
        
        if due is None or now >= due + interval or due - now > interval:
            self.next_due = now + interval
            return False
        waited = now + tolerance < due
        if waited:
            self.waiting = True
            try:
                while True:
                    try:
                        self.pump()
                    except Exception:
                        self.pump = None
                        break
                    remaining = due - self.clock()
                    if remaining <= 0:
                        break
                    self.sleep(min(remaining, self.STEP))
            finally:
                self.waiting = False
        self.next_due = due + interval
        return waited


class _ZSRScreenFilterSession(object):
    pass




























    def __init__(self, renpy, temporary_root):
        self.renpy = renpy
        self.root = _zst_os.path.join(temporary_root, "rendering-v1")
        self.session_id = None
        self.generation = -1
        self.screen_filter = "automatic"
        self.view_mode = "fit"
        self.geometry_view_mode = "fit"
        self.original_adjust = None
        self.original_drawable = None
        self.drawable_overridden = False
        self.applied_generation = -1
        self.next_poll = 0
        self.render_owner = None
        self.original_render = None
        self.wrapper = None
        self.last_root = None
        self.original_nearest = None
        self.last_nearest = None
        self.nearest_captured = False
        self.frame_rate_limit = 0
        self.super_resolution = False
        self.super_resolution_failed = False
        self.super_resolution_checked = False
        self.paced_interface = None
        self.pacing_wrapper = None
        clock = getattr(_zst_time, "monotonic", None) or _zst_time.time
        self.pacer = _ZSRFramePacer(clock, _zst_time.sleep, None)
        session = self

        def adjust_view_size(pwidth, pheight):
            config = session.renpy.config
            return _zsr_view_size(session.view_mode, pwidth, pheight,
                                  config.screen_width, config.screen_height)

        self.adjuster = adjust_view_size

    def view_modes_supported(self):
        return hasattr(self.renpy.config, "adjust_view_size")

    def sync_view_mode(self):
        pass





        config = self.renpy.config
        if not self.view_modes_supported():
            return
        current = config.adjust_view_size
        if current is not self.adjuster:
            self.original_adjust = current
        wanted = self.original_adjust if self.view_mode == "fit" else self.adjuster
        changed = current is not wanted or self.view_mode != self.geometry_view_mode
        if current is not wanted:
            config.adjust_view_size = wanted
        if self.sync_drawable_resolution():
            changed = True
        if not changed:
            return
        self.geometry_view_mode = self.view_mode
        display = getattr(self.renpy, "display", None)
        interface = getattr(display, "interface", None)
        if interface is not None and getattr(display, "draw", None) is not None:
            interface.display_reset = True

    def sync_drawable_resolution(self):
        pass




        config = self.renpy.config
        if not hasattr(config, "use_drawable_resolution"):
            return False
        current = config.use_drawable_resolution
        if self.drawable_overridden and current is not False:
            self.drawable_overridden = False
        wanted = self.view_mode == "stretch" and _zsr_draws_at_one_scale(self.renpy)
        if wanted == self.drawable_overridden:
            return False
        if wanted:
            self.original_drawable = current
            config.use_drawable_resolution = False
        else:
            config.use_drawable_resolution = self.original_drawable
        self.drawable_overridden = wanted
        return config.use_drawable_resolution != current

    def sync_frame_pacing(self):
        pass





        self.pacer.set_limit(self.frame_rate_limit)
        display = getattr(self.renpy, "display", None)
        interface = getattr(display, "interface", None)
        if self.paced_interface is not None and (interface is not self.paced_interface
                                                 or not self.frame_rate_limit):
            self.restore_frame_pacing()
        if not self.frame_rate_limit or self.paced_interface is not None:
            return True
        if interface is None or not callable(getattr(type(interface), "draw_screen", None)):
            return False
        if self.pacer.pump is None:
            pygame = (getattr(self.renpy, "pygame", None) or _zsr_sys.modules.get("pygame_sdl2")
                      or _zsr_sys.modules.get("pygame"))
            pump = getattr(getattr(pygame, "event", None), "pump", None)
            if not callable(pump):
                return False
            self.pacer.pump = pump
        session = self
        core = getattr(display, "core", None)

        def draw_screen(*args, **kwargs):
            
            drawing = kwargs.get("draw", args[2] if len(args) > 2 else True)
            if session.pacing_wrapper is draw_screen and drawing:
                try:
                    if session.pacer.wait():
                        get_time = getattr(core, "get_time", None)
                        if callable(get_time):
                            interface.frame_time = get_time()
                        
                        audio = getattr(getattr(session.renpy, "audio", None), "audio", None)
                        advance = getattr(audio, "advance_time", None)
                        if callable(advance):
                            advance()
                except Exception:
                    pass
            return type(interface).draw_screen(interface, *args, **kwargs)

        interface.draw_screen = draw_screen
        self.paced_interface, self.pacing_wrapper = interface, draw_screen
        return True

    def restore_frame_pacing(self):
        interface, wrapper = self.paced_interface, self.pacing_wrapper
        self.paced_interface = self.pacing_wrapper = None
        if interface is not None and vars(interface).get("draw_screen") is wrapper:
            del interface.draw_screen

    def install(self):
        owner = getattr(getattr(self.renpy, "display", None), "render", None)
        original = getattr(owner, "render_screen", None)
        if not callable(original):
            return
        session = self

        def render_screen(root, *args, **kwargs):
            session.poll()
            try:
                session.sync_view_mode()
            except Exception:
                pass
            try:
                pacing = session.sync_frame_pacing()
            except Exception:
                pacing = False
            session.last_root = root
            config = session.renpy.config
            has_configuration = hasattr(config, "nearest_neighbor")
            if has_configuration:
                current = config.nearest_neighbor
                if not session.nearest_captured or (session.last_nearest is not None
                                                   and current != session.last_nearest):
                    session.original_nearest = current
                    session.nearest_captured = True
                target = (session.original_nearest if session.screen_filter == "automatic"
                          else session.screen_filter == "nearest")
                config.nearest_neighbor = target
                session.last_nearest = target
            result = original(root, *args, **kwargs)
            try:
                if not has_configuration and session.screen_filter != "automatic":
                    render_type = getattr(owner, "Render", None)
                    texture = getattr(result, "render_to_texture", None)
                    if not callable(render_type) or not callable(texture):
                        raise RuntimeError("This Ren'Py renderer has no native screen sampling hook.")
                    filtered = render_type(result.width, result.height)
                    filtered.blit(texture(True), (0, 0), focus=False)
                    filtered.depends_on(result, focus=True)
                    filtered.operation = (owner.PIXELLATE if session.screen_filter == "nearest"
                                          else owner.BLIT)
                    filtered.operation_parameter = 1
                    
                    
                    owner.screen_render = filtered
                    result = filtered
                if session.super_resolution:
                    try:
                        result = session.super_resolve(owner, result)
                    except Exception:
                        session.super_resolution_failed = True
                if pacing:
                    session.publish("applied")
                else:
                    session.publish("unsupported", "This Ren'Py version cannot limit its frame rate.")
                    session.frame_rate_limit = 0
            except Exception as error:
                session.publish("unsupported", _zst_error_text(error)[:512])
                session.screen_filter = "automatic"
            return result

        self.render_owner, self.original_render, self.wrapper = owner, original, render_screen
        owner.render_screen = render_screen
        
        
        try:
            self.poll()
            self.sync_view_mode()
        except Exception:
            pass

    def super_resolve(self, owner, result):
        pass





        if self.super_resolution_failed:
            return result
        draw = _zsr_fsr_renderer(self.renpy)
        render_type = getattr(owner, "Render", None)
        if draw is None or not callable(render_type):
            return result
        width = int(round(result.width))
        height = int(round(result.height))
        if width < 1 or height < 1:
            return result
        target = _zsr_fsr_target_size(draw, width, height)
        if target is None:
            return result
        target_width, target_height = target
        if (target_width < width or target_height < height
                or (target_width == width and target_height == height)):
            return result
        if not self.super_resolution_checked:
            
            
            
            
            try:
                _zsr_register_fsr_shaders(self.renpy)
                cache = getattr(draw, "shader_cache", None)
                if cache is None:
                    cache = self.renpy.gl2.gl2shadercache.ShaderCache(
                        "cache/shaders.txt", bool(getattr(draw, "gles", True)))
                cache.get((_ZSR_FSR_EASU,))
                cache.get((_ZSR_FSR_RCAS,))
            except Exception:
                self.super_resolution_failed = True
                return result
            self.super_resolution_checked = True
        
        _zsr_register_fsr_shaders(self.renpy)
        
        
        easu = render_type(width, height)
        easu.blit(result, (0, 0))
        easu.mesh = True
        easu.shaders = (_ZSR_FSR_EASU,)
        easu.add_property("drawable_resolution", False)
        easu.add_property("mipmap", False)
        easu.add_uniform("zs_fsr_easu_size", (float(width), float(height)))
        
        rcas = render_type(width, height)
        rcas.blit(easu, (0, 0))
        rcas.mesh = True
        rcas.shaders = (_ZSR_FSR_RCAS,)
        rcas.add_property("mipmap", False)
        rcas.add_uniform("zs_fsr_rcas_size", (float(target_width), float(target_height)))
        rcas.add_uniform("zs_fsr_sharpness", _ZSR_FSR_SHARPNESS)
        
        
        owner.screen_render = rcas
        return rcas

    def poll(self):
        now = _zst_time.time()
        if now < self.next_poll:
            return
        self.next_poll = now + 0.05
        try:
            with open(_zst_os.path.join(self.root, "control.json"), "rb") as stream:
                raw = stream.read(4097)
            if len(raw) > 4096:
                return
            control = _zst_json.loads(raw.decode("utf-8"))
        except (IOError, OSError, ValueError, UnicodeError, RuntimeError):
            return
        if (not isinstance(control, dict) or isinstance(control.get("protocol"), bool)
                or control.get("protocol") != 1):
            return
        session_id, generation = control.get("session_id"), control.get("generation")
        screen_filter = control.get("screen_filter")
        
        view_mode = control.get("view_mode", "fit")
        
        frame_rate_limit = control.get("frame_rate_limit", 0)
        
        super_resolution = control.get("super_resolution", False)
        if (not isinstance(session_id, _zst_strings) or not 1 <= len(session_id) <= 128
                or isinstance(generation, bool) or not isinstance(generation, (int, type(2 ** 64)))
                or not 0 <= generation < 2 ** 64
                or screen_filter not in ("automatic", "nearest", "bilinear")
                or view_mode not in _ZSR_VIEW_MODES
                or isinstance(frame_rate_limit, bool) or not isinstance(frame_rate_limit, int)
                or not 0 <= frame_rate_limit <= _ZSR_MAX_FRAME_RATE_LIMIT
                or not isinstance(super_resolution, bool)
                or (self.session_id is not None and session_id != self.session_id)
                or generation <= self.generation):
            return
        self.session_id, self.generation, self.screen_filter = session_id, generation, screen_filter
        self.view_mode = view_mode
        self.frame_rate_limit = frame_rate_limit
        self.super_resolution = super_resolution
        if view_mode != "fit" and not self.view_modes_supported():
            self.view_mode = "fit"
            self.publish("unsupported", "This Ren'Py version always fits the game to the screen.",
                         view_mode=view_mode)
        elif self.wrapper is None:
            self.publish("unsupported", "This Ren'Py renderer has no native screen sampling hook.")
        elif self.last_root is not None:
            try:
                self.sync_view_mode()
            except Exception:
                pass
            redraw = getattr(self.render_owner, "redraw", None)
            if callable(redraw):
                redraw(self.last_root, 0)

    def publish(self, status, error=None, view_mode=None):
        if self.session_id is None or self.applied_generation == self.generation:
            return
        value = dict(protocol=1, session_id=self.session_id, generation=self.generation,
                     screen_filter=self.screen_filter, view_mode=view_mode or self.view_mode,
                     frame_rate_limit=self.frame_rate_limit,
                     super_resolution=self.super_resolution, status=status)
        if error:
            value["error"] = error
        path = _zst_os.path.join(self.root, "snapshot.json")
        try:
            with open(path + ".tmp", "wb") as stream:
                stream.write(_zst_json.dumps(value).encode("utf-8"))
            _zst_os.rename(path + ".tmp", path)
            self.applied_generation = self.generation
        except (IOError, OSError):
            pass

    def close(self):
        self.restore_frame_pacing()
        if self.render_owner is not None and getattr(self.render_owner, "render_screen", None) is self.wrapper:
            self.render_owner.render_screen = self.original_render
        if self.nearest_captured and getattr(self.renpy.config, "nearest_neighbor", None) == self.last_nearest:
            self.renpy.config.nearest_neighbor = self.original_nearest
        if getattr(self.renpy.config, "adjust_view_size", None) is self.adjuster:
            self.renpy.config.adjust_view_size = self.original_adjust
        if self.drawable_overridden and getattr(self.renpy.config, "use_drawable_resolution", None) is False:
            self.renpy.config.use_drawable_resolution = self.original_drawable
        self.drawable_overridden = False
        self.last_root = None


def _zs_screen_filter_install(renpy):
    global _ZSR_SCREEN_FILTER
    _zs_screen_filter_close()
    temporary_root = _zst_os.environ.get("TMPDIR")
    if temporary_root and _zst_os.path.isabs(temporary_root):
        _ZSR_SCREEN_FILTER = _ZSRScreenFilterSession(renpy, temporary_root)
        _ZSR_SCREEN_FILTER.install()


def _zs_screen_filter_poll():
    if _ZSR_SCREEN_FILTER is not None:
        try:
            _ZSR_SCREEN_FILTER.poll()
        except Exception:
            pass


def _zs_screen_filter_close():
    global _ZSR_SCREEN_FILTER
    if _ZSR_SCREEN_FILTER is not None:
        _ZSR_SCREEN_FILTER.close()
        _ZSR_SCREEN_FILTER = None


class _ZSTFontReference(_zst_string):
    def __new__(cls, name, owner, primary, fallback, fallback_bold=None, fallback_italic=None, language=None):
        result = _zst_string.__new__(cls, name)
        result.owner = owner
        result.primary = primary
        result.fallback = fallback
        result.fallback_bold = fallback_bold
        result.fallback_italic = fallback_italic
        result.language = language
        return result


class _ZSTFallbackFace(_zst_string):
    pass

    def __new__(cls, name, game_font, game_bold, game_italic):
        result = _zst_string.__new__(cls, name)
        result.game_font = game_font
        result.game_bold = game_bold
        result.game_italic = game_italic
        return result


class _ZSTGameMetricsFont(object):
    pass


    def __init__(self, face, ascent, line_spacing):
        self.face = face
        self.zst_ascent = ascent
        self.zst_line_spacing = line_spacing

    def glyphs(self, *args, **kwargs):
        result = self.face.glyphs(*args, **kwargs)
        for glyph in result:
            glyph.ascent = self.zst_ascent
            glyph.line_spacing = self.zst_line_spacing
        return result

    def __getattr__(self, name):
        return getattr(self.face, name)


class _ZSTRenPyProxy(object):
    def __init__(self, owner, **overrides):
        self.owner = owner
        self.overrides = overrides

    def __getattr__(self, name):
        if name in self.overrides:
            return self.overrides[name]
        return getattr(self.owner, name)


def _zsr_function(value):
    return getattr(value, "__func__", getattr(value, "im_func", value))


def _zsr_premultiplied_layout(layout):
    pass





    function = _zsr_function(getattr(layout, "__init__", None))
    code = getattr(function, "__code__", getattr(function, "func_code", None))
    pending = list(getattr(code, "co_consts", ()))
    while pending:
        value = pending.pop()
        if isinstance(value, tuple):
            pending.extend(value)
        elif isinstance(value, _zst_strings) and value == "premultiplied":
            return True
    return False


def _zsr_clone_function(value, namespace):
    function = _zsr_function(value)
    code = getattr(function, "__code__", getattr(function, "func_code", None))
    defaults = getattr(function, "__defaults__", getattr(function, "func_defaults", None))
    closure = getattr(function, "__closure__", getattr(function, "func_closure", None))
    if code is None:
        return None
    result = _zsr_types.FunctionType(code, namespace, function.__name__, defaults, closure)
    if hasattr(function, "__kwdefaults__"):
        result.__kwdefaults__ = function.__kwdefaults__
    return result


def _zsr_clusters(text):
    pass
    start = 0
    join_next = False
    for index, limit, code in _zsr_scalar_spans(text):
        character = text[index:limit]
        category = _zsr_unicode_data.category(character) if len(character) == 1 else "Lo"
        combining = category in ("Mn", "Mc", "Me") or code in (0x200c, 0x200d)
        combining = combining or 0xfe00 <= code <= 0xfe0f or 0xe0100 <= code <= 0xe01ef
        if index and not combining and not join_next:
            yield start, index
            start = index
        join_next = code == 0x200d or (len(character) == 1 and _zsr_unicode_data.combining(character) == 9)
    if text:
        yield start, len(text)


try:
    _zsr_unichr = unichr
except NameError:
    _zsr_unichr = chr


def _zsr_unspaced(code):
    pass
    return (0x2e80 <= code <= 0x31ff or 0x3400 <= code <= 0x4dbf or 0x4e00 <= code <= 0x9fff
            or 0xf900 <= code <= 0xfaff or 0xff66 <= code <= 0xff9f or 0x20000 <= code <= 0x3ffff)


def _zsr_words(text):
    pass


    word = None
    for start, end in _zsr_clusters(text):
        code = next(_zsr_scalar_spans(text[start:end]))[2]
        try:
            category = _zsr_unicode_data.category(_zsr_unichr(code))
        except ValueError:
            
            category = "So"
        if category[0] in "LMN" and not _zsr_unspaced(code):
            if word is None:
                word = start
            continue
        if word is not None:
            yield word, start
            word = None
        yield start, end
    if word is not None:
        yield word, len(text)


def _zsr_uppercase(text, language):
    pass

    turkic = (language or "").replace("_", "-").split("-")[0].lower() in ("tr", "az")
    result = []
    for index, limit, code in _zsr_scalar_spans(text):
        character = text[index:limit]
        upper = character
        if limit - index == 1 and _zsr_unicode_data.category(character) == "Ll":
            if turkic and character == u"i":
                upper = u"\u0130"
            elif character == u"\u00df":
                upper = u"\u1e9e"
            else:
                upper = character.upper()
                if len(upper) != 1:
                    upper = character
        result.append(upper)
    return u"".join(result)


def _zsr_scalar_spans(text):
    pass
    index = 0
    while index < len(text):
        code = ord(text[index])
        end = index + 1
        if 0xd800 <= code <= 0xdbff and end < len(text):
            low = ord(text[end])
            if 0xdc00 <= low <= 0xdfff:
                code = 0x10000 + ((code - 0xd800) << 10) + low - 0xdc00
                end += 1
        yield index, end, code
        index = end



_ZSR_MAC_ROMAN_HIGH = (
    196, 197, 199, 201, 209, 214, 220, 225, 224, 226, 228, 227, 229, 231, 233, 232,
    234, 235, 237, 236, 238, 239, 241, 243, 242, 244, 246, 245, 250, 249, 251, 252,
    8224, 176, 162, 163, 167, 8226, 182, 223, 174, 169, 8482, 180, 168, 8800, 198, 216,
    8734, 177, 8804, 8805, 165, 181, 8706, 8721, 8719, 960, 8747, 170, 186, 937, 230, 248,
    191, 161, 172, 8730, 402, 8776, 8710, 171, 187, 8230, 160, 192, 195, 213, 338, 339,
    8211, 8212, 8220, 8221, 8216, 8217, 247, 9674, 255, 376, 8260, 8364, 8249, 8250, 64257, 64258,
    8225, 183, 8218, 8222, 8240, 194, 202, 193, 203, 200, 205, 206, 207, 204, 211, 212,
    63743, 210, 218, 219, 217, 305, 710, 732, 175, 728, 729, 730, 184, 733, 731, 711)
_ZSR_MAC_ROMAN_BYTE = dict((code, 0x80 + index) for index, code in enumerate(_ZSR_MAC_ROMAN_HIGH))


def _zsr_cmap_lookup(data, offset, code):
    pass
    unpack = _zsr_struct.unpack_from
    form = unpack(">H", data, offset)[0]
    if form == 0:
        return bytearray(data[offset + 6 + code:offset + 7 + code])[0] if code < 256 else 0
    if form == 6:
        first, count = unpack(">HH", data, offset + 6)
        if first <= code < first + count:
            return unpack(">H", data, offset + 10 + 2 * (code - first))[0]
        return 0
    if form == 4:
        segments = unpack(">H", data, offset + 6)[0] // 2
        ends = offset + 14
        starts = ends + 2 * segments + 2
        deltas = starts + 2 * segments
        ranges = deltas + 2 * segments
        for i in range(segments):
            if code > unpack(">H", data, ends + 2 * i)[0]:
                continue
            start = unpack(">H", data, starts + 2 * i)[0]
            if code < start:
                return 0
            delta = unpack(">h", data, deltas + 2 * i)[0]
            range_offset = unpack(">H", data, ranges + 2 * i)[0]
            if not range_offset:
                return (code + delta) & 0xFFFF
            glyph = unpack(">H", data, ranges + 2 * i + range_offset + 2 * (code - start))[0]
            return (glyph + delta) & 0xFFFF if glyph else 0
        return 0
    if form == 12:
        for i in range(unpack(">I", data, offset + 12)[0]):
            first, last, glyph = unpack(">III", data, offset + 16 + 12 * i)
            if first <= code <= last:
                return glyph + code - first
        return 0
    return None


def _zsr_sfnt_tables(data, index):
    pass
    unpack = _zsr_struct.unpack_from
    base = 0
    if data[:4] == b"ttcf":
        base = unpack(">I", data, 12 + 4 * index)[0]
    tables = {}
    for i in range(unpack(">H", data, base + 4)[0]):
        tag, _, table_offset, _ = unpack(">4sIII", data, base + 12 + 16 * i)
        tables[tag] = table_offset
    return tables


def _zsr_cmap_tables(data, cmap):
    pass
    if cmap is None:
        return None, None
    unpack = _zsr_struct.unpack_from
    unicode_table = mac_table = None
    rank = 99
    for i in range(unpack(">H", data, cmap + 2)[0]):
        platform, encoding, sub = unpack(">HHI", data, cmap + 4 + 8 * i)
        if platform == 1 and encoding == 0:
            mac_table = cmap + sub
        order = {(3, 10): 0, (0, 4): 1, (0, 6): 1, (3, 1): 2}.get((platform, encoding), 3 if platform == 0 else 99)
        if order < rank:
            rank, unicode_table = order, cmap + sub
    return unicode_table, mac_table


def _zsr_caps_font(data, index):
    pass



    try:
        unpack = _zsr_struct.unpack_from
        tables = _zsr_sfnt_tables(data, index)
        unicode_table = _zsr_cmap_tables(data, tables.get(b"cmap"))[0]
        if unicode_table is None:
            return False
        hhea, hmtx = tables.get(b"hhea"), tables.get(b"hmtx")
        metrics = unpack(">H", data, hhea + 34)[0] if hhea is not None and hmtx is not None else 0

        def advance(glyph):
            if not metrics:
                return None
            return unpack(">H", data, hmtx + 4 * min(glyph, metrics - 1))[0]

        capitals = [_zsr_cmap_lookup(data, unicode_table, code) for code in range(0x41, 0x5b)]
        if not all(capitals):
            return False
        widths = set(advance(glyph) for glyph in capitals)
        monospaced = len(widths) == 1
        caps = 0
        for code, capital in zip(range(0x61, 0x7b), capitals):
            glyph = _zsr_cmap_lookup(data, unicode_table, code)
            if not glyph or glyph == capital or (
                    not monospaced and advance(glyph) is not None and advance(glyph) == advance(capital)):
                caps += 1
        return caps >= 24
    except Exception:
        return False


def _zsr_mac_roman_unicode_cmap(data, index):
    pass





    try:
        unicode_table, mac_table = _zsr_cmap_tables(data, _zsr_sfnt_tables(data, index).get(b"cmap"))
        if unicode_table is None or mac_table is None:
            return False
        wrong = right = 0
        for byte in range(0x80, 0x100):
            mac_code = _ZSR_MAC_ROMAN_HIGH[byte - 0x80]
            if mac_code == byte:
                continue
            glyph = _zsr_cmap_lookup(data, unicode_table, byte)
            if not glyph:
                continue
            same_byte = _zsr_cmap_lookup(data, mac_table, byte)
            proper = _ZSR_MAC_ROMAN_BYTE.get(byte)
            proper_glyph = _zsr_cmap_lookup(data, mac_table, proper) if proper is not None else None
            if glyph == same_byte and glyph != proper_glyph:
                wrong += 1
            elif glyph == proper_glyph:
                right += 1
        return wrong >= 4 and wrong > right
    except Exception:
        return False


def _zsr_complex(text):
    for character in text:
        code = ord(character)
        if (_zsr_unicode_data.bidirectional(character) in ("R", "AL", "AN")
                or 0x0900 <= code <= 0x109f or 0x1780 <= code <= 0x17ff
                or 0x1a00 <= code <= 0x1cff or 0xa980 <= code <= 0xaaff):
            return True
    return False


class _ZSTShapedFont(object):
    def __init__(self, owner, primary, fallback, size, bold=False, italic=False,
                 outline=0, antialias=True, underline=False, fallback_bold=None, fallback_italic=None):
        self.owner = owner
        self.primary = primary
        self.fallback = fallback
        self.size_value = max(1.0, float(size))
        self.bold = float(bold)
        self.italic = bool(italic)
        self.outline = max(0.0, float(outline))
        self.antialias = bool(antialias)
        self.underline = bool(underline)
        self.fallback_bold = fallback_bold
        self.fallback_italic = fallback_italic
        self.language = owner.language
        self.runs = _zsr_collections.OrderedDict()
        self.images = _zsr_collections.OrderedDict()
        metrics = self.run(u"M")
        self.ascent = int(metrics["ascent"])
        self.descent = int(metrics["descent"])
        self.height = int(metrics["height"])

    def run(self, text, level=0):
        source = _zst_string(text)
        direction = "rtl" if level % 2 else "ltr"
        key = (source, direction)
        value = self.runs.get(key)
        if value is None:
            value = self.owner.shape(self.primary[0], self.primary[1], source,
                self.size_value, direction, self.language,
                bold=self.bold, italic=self.italic, outline=self.outline,
                antialias=self.antialias,
                fallback_bytes=None if self.fallback is None else self.fallback[0],
                fallback_bold=self.fallback_bold, fallback_italic=self.fallback_italic)
            cost = sum(len(item["rgba"]) + 256 for item in value["glyphs"])
            self.owner.remember(self.runs, key, value, cost)
        return value

    def glyphs(self, text, level=0):
        
        
        source = _zst_string(text)
        run = self.run(source, level)
        scalars = list(_zsr_scalar_spans(source))
        result = []
        for index, item in enumerate(run["glyphs"]):
            glyph = self.owner.glyph_type()
            cluster = max(0, min(int(item["cluster"]), max(0, len(scalars) - 1)))
            glyph.character = scalars[cluster][2] if scalars else 0
            
            
            glyph.ascent = max(0, self.ascent)
            glyph.descent = max(0, -self.descent)
            glyph.line_spacing = max(1, self.height)
            glyph.advance = float(item["advance_x"])
            glyph.width = max(glyph.advance, float(item["left"]) + float(item["width"]) + float(item["offset_x"]))
            glyph.draw = True
            glyph._zst_source = source
            glyph._zst_level = level
            glyph._zst_index = index
            result.append(glyph)
        return result

    def item(self, glyph, runs):
        source = glyph._zst_source
        level = getattr(glyph, "_zst_level", 0)
        key = (source, level % 2)
        if key not in runs:
            runs[key] = self.run(source, level)
        return runs[key]["glyphs"][glyph._zst_index]

    def bounds(self, glyphs, bounds):
        
        
        x, y, right, bottom = bounds
        runs = {}
        for glyph in glyphs:
            item = self.item(glyph, runs)
            gx = int(_zsr_math.floor(glyph.x + item["offset_x"] + item["left"]))
            gy = int(_zsr_math.floor(glyph.y - item["offset_y"] - item["top"]))
            x, y = min(x, gx), min(y, gy)
            right = max(right, gx + item["width"])
            bottom = max(bottom, gy + item["rows"])
            glyph.add_left = max(int(glyph.x - gx), 0)
            glyph.add_right = max(int(gx + item["width"] - glyph.x - glyph.width), 0)
            glyph.add_top = max(int(glyph.y - gy), 0)
            glyph.add_bottom = max(int(gy + item["rows"] - glyph.y - glyph.line_spacing), 0)
        return x, y, right, bottom

    def image(self, item, color, premultiplied=False):
        if not item["width"] or not item["rows"]:
            return None
        color = tuple(color)
        if len(color) == 3:
            color += (255,)
        key = (item["font_index"], item["glyph_id"], color, premultiplied)
        surface = self.images.get(key)
        if surface is None:
            size = (int(item["width"]), int(item["rows"]))
            rgba = (self.owner.premultiply(item["rgba"], color)
                    if premultiplied else item["rgba"])
            surface = self.owner.rgba_surface(rgba, size)
            if not premultiplied and color != (255, 255, 255, 255):
                
                
                tint = self.owner.empty_rgba_surface(size)
                tint.fill(color)
                surface.blit(tint, (0, 0), special_flags=self.owner.pygame.BLEND_RGBA_MULT)
            self.owner.remember(self.images, key, surface,
                                int(item["width"]) * int(item["rows"]) * 4)
        return surface

    def draw(self, target, xo, yo, color, glyphs, underline, strikethrough, black_color):
        del black_color
        premultiplied = self.owner.premultiplied
        line_color = color
        if premultiplied:
            line_color = tuple(channel * color[3] // 255 for channel in color[:3]) + (color[3],)
        runs = {}
        for glyph in glyphs:
            item = self.item(glyph, runs)
            surface = self.image(item, color, premultiplied) if getattr(glyph, "draw", True) else None
            if surface is not None:
                x = glyph.x + xo + item["offset_x"] + item["left"]
                y = glyph.y + yo - item["offset_y"] - item["top"]
                position = (int(round(x)), int(round(y)))
                if premultiplied:
                    target.blit(surface, position, special_flags=self.owner.pygame.BLEND_PREMULTIPLIED)
                else:
                    target.blit(surface, position)
            thickness = max(1, int(round(self.size_value / 14)))
            if underline:
                adjustment = getattr(glyph, "delta_x_adjustment", 0)
                target.fill(line_color, (int(glyph.x + xo - adjustment), int(glyph.y + yo + thickness),
                                    max(1, int(_zsr_math.ceil(glyph.advance + adjustment))), thickness))
            if strikethrough:
                target.fill(line_color, (int(glyph.x + xo), int(glyph.y + yo - self.ascent / 3),
                                    max(1, int(_zsr_math.ceil(glyph.advance))), thickness))

    
    def get_ascent(self):
        return self.ascent

    def get_descent(self):
        return self.descent

    def get_height(self):
        return self.height

    def get_linesize(self):
        return self.height

    def size(self, text):
        run = self.run(text)
        advance = sum(item["advance_x"] for item in run["glyphs"])
        return max(0, int(_zsr_math.ceil(advance))), max(1, int(run["height"]))

    def render(self, text, antialias, color, background=None):
        del antialias
        run = self.run(text)
        pen = 0.0
        left = 0
        right = self.size(text)[0]
        top = 0
        bottom = max(1, int(run["height"]))
        positions = []
        for item in run["glyphs"]:
            x = pen + item["offset_x"] + item["left"]
            y = run["ascent"] - item["offset_y"] - item["top"]
            left, top = min(left, int(_zsr_math.floor(x))), min(top, int(_zsr_math.floor(y)))
            right = max(right, int(_zsr_math.ceil(x + item["width"])))
            bottom = max(bottom, int(_zsr_math.ceil(y + item["rows"])))
            positions.append((item, x, y))
            pen += item["advance_x"]
        surface = self.owner.renpy.display.pgrender.surface((max(1, right - left), max(1, bottom - top)), True)
        surface.fill((0, 0, 0, 0) if background is None else background)
        for item, x, y in positions:
            image = self.image(item, color)
            if image is not None:
                surface.blit(image, (int(round(x - left)), int(round(y - top))))
        if self.underline:
            thickness = max(1, int(round(self.size_value / 14)))
            surface.fill(color, (0, min(surface.get_height() - thickness,
                                       self.ascent + thickness - top), surface.get_width(), thickness))
        return surface


class _ZSTRenderingSession(object):
    FONT_BYTES_LIMIT = 32 * 1024 * 1024

    def __init__(self, session, renpy, text_module):
        self.session = session
        self.renpy = renpy
        self.text_module = text_module
        self.font_module = getattr(getattr(renpy, "text", None), "font", None)
        if self.font_module is None:
            self.font_module = getattr(renpy.display, "font", None)
        self.language = (session.identity or ("", ""))[1]
        self.bindings = []
        self.active = []
        self.segment_scopes = []
        
        
        self.prepared_failure = False
        self.font_data = _zsr_collections.OrderedDict()
        self.coverages = _zsr_collections.OrderedDict()
        self.mac_roman_cmaps = {}
        self.caps_fonts = {}
        self.fonts = _zsr_collections.OrderedDict()
        self.metric_fonts = _zsr_collections.OrderedDict()
        self.error = None
        self.shape = None
        self.bidi = None
        self.premultiply = None
        self.premultiplied = False
        self.coverage = None
        self.glyph_type = None
        self.pygame = None
        self.original_get_font = None
        self.raster_entries = _zsr_collections.OrderedDict()
        self.raster_bytes = 0
        self.raster_budget = 16 * 1024 * 1024
        self.engine_image_fonts = None
        self.engine_image_scale = 1.0
        self.engine_scale = 1.0
        self.cache_text_scale = 1.0
        self.scaled_image_fonts = {}
        
        self.font_groups = {}

    def group_for(self, group, text):
        pass








        group_type = getattr(self.font_module, "FontGroup", None)
        mapping = getattr(group, "map", None)
        if (group_type is None or not isinstance(group, group_type)
                or not isinstance(mapping, dict) or None in mapping or not mapping):
            return group
        char_map = getattr(group, "char_map", None) or {}
        if all(char_map.get(ord(c), ord(c)) in mapping for c in text):
            return group
        entry = self.font_groups.get(id(group))
        if entry is None or entry[0] is not group:
            counts = {}
            for font in mapping.values():
                counts[font] = counts.get(font, 0) + 1
            default = max(sorted(counts, key=repr), key=lambda font: counts[font])
            extended = group_type.__new__(group_type)
            vars(extended).update(vars(group))
            extended.map = dict(mapping)
            extended.map[None] = default
            entry = self.font_groups[id(group)] = (group, extended)
        return entry[1]

    def remember(self, cache, key, value, cost):
        identity = (id(cache), key)
        prior = self.raster_entries.pop(identity, None)
        if prior is not None:
            self.raster_bytes -= prior[1]
        if cost > self.raster_budget:
            return
        cache[key] = value
        self.raster_entries[identity] = (cache, cost)
        self.raster_bytes += cost
        while self.raster_bytes > self.raster_budget or len(self.raster_entries) > 4096:
            old_identity, (old_cache, old_cost) = self.raster_entries.popitem(last=False)
            old_cache.pop(old_identity[1], None)
            self.raster_bytes -= old_cost

    def reconfigure(self):
        self.error = None
        self.prepared_failure = False
        self.session.rendering_failure = None
        self.language = (self.session.identity or ("", ""))[1]
        for cache, cost in self.raster_entries.values():
            cache.clear()
        self.raster_entries.clear()
        self.raster_bytes = 0
        self.fonts.clear()
        self.coverages.clear()
        self.mac_roman_cmaps.clear()
        self.caps_fonts.clear()
        self.metric_fonts.clear()
        self.font_data.clear()

    def rgba_masks(self):
        if _zsr_sys.byteorder == "big":
            return (0xff000000, 0x00ff0000, 0x0000ff00, 0x000000ff)
        return (0x000000ff, 0x0000ff00, 0x00ff0000, 0xff000000)

    def empty_rgba_surface(self, size):
        return self.pygame.Surface(size, 0, 32, self.rgba_masks())

    def rgba_surface(self, rgba, size):
        width, height = size
        if (not 0 < width <= 4096 or not 0 < height <= 4096 or
                len(rgba) != width * height * 4 or len(rgba) > 32 * 1024 * 1024):
            raise ValueError("Invalid native translation glyph bitmap")
        surface_type = getattr(self.pygame, "Surface", None)
        if callable(getattr(surface_type, "from_data", None)):
            
            
            surface = self.empty_rgba_surface(size)
            surface.from_data(rgba)
            return surface
        image = getattr(self.pygame, "image", None)
        create = getattr(image, "frombytes", None) or getattr(image, "fromstring", None)
        if callable(create):
            
            
            return create(rgba, size, "RGBA")
        load = getattr(image, "load", None)
        if not callable(load):
            raise RuntimeError("The engine has no supported RGBA surface upload API")
        
        
        
        
        def chunk(kind, payload):
            value = kind + payload
            return (_zsr_struct.pack(">I", len(payload)) + value
                    + _zsr_struct.pack(">I", _zsr_zlib.crc32(value) & 0xffffffff))
        stride = width * 4
        rows = b"".join(b"\0" + rgba[offset:offset + stride]
                        for offset in range(0, len(rgba), stride))
        header = _zsr_struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
        png = (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header)
               + chunk(b"IDAT", _zsr_zlib.compress(rows, 1)) + chunk(b"IEND", b""))
        stream = _zsr_io.BytesIO(png)
        try:
            return load(stream, "PNG")
        finally:
            stream.close()

    def bind(self, owner, name, value):
        self.bindings.append((owner, name, name in vars(owner), vars(owner).get(name), value))
        setattr(owner, name, value)

    def prepared(self):
        return self.session.prepared_language is not None and not self.prepared_failure

    def current_translated(self):
        
        return self.ownership(self.active[-1]) if self.active else None

    def live_values(self, displayable):
        record = self.session.records.get(id(displayable))
        if record is None or record["ref"]() is not displayable:
            return ()
        tokens = getattr(displayable, "tokens", ()) or ()
        groups = tokens if self.session.legacy else (tokens,)
        return tuple(group[index][1]
                     for group, marked in zip(groups, record.get("translated_positions", ()))
                     for index in marked if index < len(group))

    def translated_values(self, displayable):
        values = self.live_values(displayable)
        if values or not self.prepared():
            return values
        
        
        tokens = getattr(displayable, "tokens", ()) or ()
        groups = tokens if self.session.legacy else (tokens,)
        kind = self.session.text_kind
        return tuple(token[1] for group in groups for token in group
                     if len(token) > 1 and token[0] == kind and isinstance(token[1], _zst_strings))

    def ownership(self, displayable):
        if self.live_values(displayable):
            return "live"
        return "prepared" if self.prepared() else None

    def translated(self, displayable):
        return bool(self.translated_values(displayable))

    def translated_text(self, text):
        if self.segment_scopes:
            return self.segment_scopes[-1]
        if self.active and any(value is text for value in self.live_values(self.active[-1])):
            return "live"
        return "prepared" if self.prepared() else None

    def fallback_path(self, ownership):
        if ownership == "live":
            return self.session.font_path or self.session.prepared_font_path
        return self.session.prepared_font_path or self.session.font_path

    def text_language(self, ownership):
        if ownership == "prepared" and self.session.prepared_language:
            return self.session.prepared_language
        return (self.session.identity or ("", ""))[1]

    def needs_shaping(self, name, values):
        pass


        for value in values:
            flags = self.covered(name, value)
            if flags is not None and (not all(flags) or _zsr_complex(value)):
                return True
        return False

    def rtl(self, displayable):
        return any(_zsr_unicode_data.bidirectional(c) in ("R", "AL", "AN")
                   for value in self.translated_values(displayable) for c in value)

    def load_font(self, name):
        if not _zst_text(name, 4096):
            return None
        name = _zst_string(name)
        if name in self.font_data:
            return self.font_data[name]
        index = 0
        filename = name
        if "@" in name:
            number, filename = name.split("@", 1)
            try:
                index = int(number)
            except ValueError:
                return None
            if not 0 <= index <= 1024:
                return None
        stream = None
        try:
            try:
                stream = self.renpy.loader.load(filename, directory="fonts")
            except TypeError:
                stream = self.renpy.loader.load(filename)
            data = stream.read(self.FONT_BYTES_LIMIT + 1)
            if not data or len(data) > self.FONT_BYTES_LIMIT:
                return None
            value = (data, index)
            self.font_data[name] = value
            while (len(self.font_data) > 8 or
                   sum(len(entry[0]) for entry in self.font_data.values()) > self.FONT_BYTES_LIMIT):
                self.font_data.popitem(last=False)
            return value
        except Exception:
            return None
        finally:
            if stream is not None:
                stream.close()

    def resolve(self, name, bold=False, italic=False):
        mapping = getattr(self.renpy.config, "font_replacement_map", {})
        selected = mapping.get((name, bold, italic), (name, bold, italic))
        return selected[0], selected[1], selected[2]

    def covered(self, name, text):
        key = (name, _zst_string(text))
        if key not in self.coverages:
            data = self.load_font(name)
            if data is None:
                return None
            try:
                flags = self.coverage(data[0], data[1], _zst_string(text))
                spans = list(_zsr_scalar_spans(text))
                if len(flags) != len(spans):
                    return None
                if name not in self.mac_roman_cmaps:
                    if len(self.mac_roman_cmaps) > 64:
                        self.mac_roman_cmaps.clear()
                    self.mac_roman_cmaps[name] = _zsr_mac_roman_unicode_cmap(data[0], data[1])
                if self.mac_roman_cmaps[name]:
                    
                    flags = [flag and not (0x80 <= span[2] <= 0xFF and
                                           _ZSR_MAC_ROMAN_HIGH[span[2] - 0x80] != span[2])
                             for flag, span in zip(flags, spans)]
                self.coverages[key] = tuple(bool(flag) for flag, span in zip(flags, spans)
                                           for _ in range(span[1] - span[0]))
                while len(self.coverages) > 2048:
                    self.coverages.popitem(last=False)
            except Exception:
                return None
        return self.coverages[key]

    def caps_font(self, name):
        pass
        if name not in self.caps_fonts:
            upper = self.covered(name, u"ABCDEFGHIJKLMNOPQRSTUVWXYZ")
            lower = self.covered(name, u"abcdefghijklmnopqrstuvwxyz")
            data = self.load_font(name)
            if upper is None or lower is None or data is None:
                return False
            if len(self.caps_fonts) > 64:
                self.caps_fonts.clear()
            self.caps_fonts[name] = all(upper) and (not any(lower) or _zsr_caps_font(data[0], data[1]))
        return self.caps_fonts[name]

    def game_metrics_font(self, original, name, values, args, kwargs):
        pass
        key = "fn" if "fn" in values else None
        if key is None or "bold" not in values or "italics" not in values:
            return original(*[_zst_string(name) if value is name else value for value in args], **kwargs)
        face_values = dict(values)
        face_values[key] = _zst_string(name)
        face = original(**face_values)
        game_values = dict(values)
        game_values.update(fn=name.game_font, bold=name.game_bold, italics=name.game_italic)
        try:
            game = original(**game_values)
        except Exception:
            return face
        ascent = getattr(game, "ascent", None)
        line_spacing = getattr(game, "lineskip", None)
        if not isinstance(ascent, int) or not isinstance(line_spacing, int) or line_spacing <= 0:
            return face
        cache_key = (id(face), ascent, line_spacing)
        result = self.metric_fonts.get(cache_key)
        if result is None or result.face is not face:
            result = _ZSTGameMetricsFont(face, ascent, line_spacing)
            self.metric_fonts[cache_key] = result
            while len(self.metric_fonts) > 32:
                self.metric_fonts.popitem(last=False)
        return result

    def shaped_font(self, primary, fallback, size, bold=False, italic=False,
                    outline=0, antialias=True, underline=False, fallback_bold=None, fallback_italic=None,
                    language=None):
        self.language = language if language is not None else (self.session.identity or ("", ""))[1]
        key = (self.language, id(primary[0]), primary[1], None if fallback is None else id(fallback[0]),
               float(size), float(bold), bool(italic), float(outline), bool(antialias), bool(underline),
               fallback_bold, fallback_italic)
        result = self.fonts.get(key)
        if result is None:
            result = _ZSTShapedFont(self, primary, fallback, size, bold, italic, outline,
                                   antialias, underline, fallback_bold, fallback_italic)
            self.fonts[key] = result
            while len(self.fonts) > 16:
                self.fonts.popitem(last=False)
        return result

    def font_arguments(self, args, kwargs):
        function = _zsr_function(self.original_get_font)
        code = getattr(function, "__code__", getattr(function, "func_code", None))
        values = dict(kwargs)
        if code is not None:
            names = code.co_varnames[:code.co_argcount]
            defaults = getattr(function, "__defaults__", getattr(function, "func_defaults", None)) or ()
            for name, value in zip(names[len(names) - len(defaults):], defaults):
                values.setdefault(name, value)
            values.update(zip(names, args))
        return values

    def prepare_scaled_caches(self, requested, effective):
        
        
        
        
        
        
        if self.session.text_scale == 1.0:
            
            self.restore_scaled_caches()
            return
        module = self.font_module
        if (not isinstance(getattr(module, "font_cache", None), dict) or
                not isinstance(getattr(module, "scaled_image_fonts", None), dict) or
                not hasattr(module, "last_scale")):
            return
        if self.engine_image_fonts is None:
            self.engine_image_fonts = module.scaled_image_fonts
            self.engine_image_scale = self.engine_scale = float(module.last_scale)
            self.cache_text_scale = self.session.text_scale
            self.scaled_image_fonts = {self.engine_image_scale: self.engine_image_fonts}
        if ((requested != 1.0 and requested != self.engine_scale) or
                self.session.text_scale != self.cache_text_scale):
            if requested != 1.0:
                self.engine_scale = requested
            self.cache_text_scale = self.session.text_scale
            self.clear_scaled_caches()
        if effective != 1.0:
            module.scaled_image_fonts = self.scaled_image_fonts.setdefault(effective, {})
            module.last_scale = effective

    def clear_scaled_caches(self):
        for cache in self.scaled_image_fonts.values():
            cache.clear()
        self.font_module.font_cache.clear()
        self.scaled_image_fonts = {self.engine_image_scale: self.engine_image_fonts}

    def restore_scaled_caches(self):
        if self.engine_image_fonts is None:
            return
        self.clear_scaled_caches()
        self.font_module.scaled_image_fonts = self.engine_image_fonts
        self.font_module.last_scale = self.engine_image_scale
        self.engine_image_fonts = None

    def install(self):
        native = _zsr_sys.modules.get("_zs_renpy_native_control")
        self.shape = getattr(native, "_shape_text", None)
        self.bidi = getattr(native, "_bidi_paragraph", None)
        self.coverage = getattr(native, "_font_coverage", None)
        self.premultiply = getattr(native, "_premultiply_glyph", None)
        self.pygame = (_zsr_sys.modules.get("pygame_sdl2")
                       or _zsr_sys.modules.get("pygame") or getattr(self.renpy, "pygame", None))
        if not callable(self.shape) or not callable(self.coverage) or self.font_module is None or self.pygame is None:
            return False
        self.premultiplied = (not self.session.legacy and
                              _zsr_premultiplied_layout(getattr(self.text_module, "Layout", None)))
        if self.premultiplied and (not callable(self.premultiply) or
                                  not hasattr(self.pygame, "BLEND_PREMULTIPLIED")):
            return False
        self.original_get_font = getattr(self.font_module, "get_font", None)
        if not callable(self.original_get_font):
            return False
        owner = self
        original = self.original_get_font
        loader = getattr(self.renpy, "loader", None)
        original_load = getattr(loader, "load", None)
        if not callable(original_load):
            return False

        def load(name, *args, **kwargs):
            
            
            
            if name is not None and name in (owner.session.font_path, owner.session.prepared_font_path):
                return open(name, "rb")
            return original_load(name, *args, **kwargs)

        self.bind(loader, "load", load)

        def get_font(*args, **kwargs):
            values = owner.font_arguments(args, kwargs)
            scale = owner.session.text_scale
            scaling = scale != 1.0 and (owner.active or owner.session.active_renders)
            if "scale" in values:
                requested = float(values["scale"])
                owner.prepare_scaled_caches(requested, requested * scale if scaling else requested)
            if scaling:
                if "scale" in values:
                    
                    
                    values["scale"] = float(values["scale"]) * scale
                elif "size" in values:
                    
                    
                    
                    key = (values.get("fn", values.get("origfn")), values["size"],
                           values.get("bold", values.get("origbold", False)),
                           values.get("italics", values.get("origitalics", False)))
                    if key not in getattr(owner.font_module, "image_fonts", {}):
                        values["size"] = max(1, int(round(float(values["size"]) * scale)))
                args, kwargs = (), values
            name = values.get("fn", values.get("origfn", args[0] if args else None))
            if isinstance(name, _ZSTFallbackFace):
                return owner.game_metrics_font(original, name, values, args, kwargs)
            if isinstance(name, _ZSTFontReference):
                size = float(values.get("size", 20)) * float(values.get("scale", 1.0))
                if not size <= _ZSR_MAX_SHAPED_SIZE:
                    
                    
                    
                    return original(*args, **kwargs)
                return owner.shaped_font(name.primary, name.fallback, size,
                    values.get("bold", False), values.get("italics", False),
                    values.get("outline", 0), values.get("antialias", True),
                    fallback_bold=name.fallback_bold, fallback_italic=name.fallback_italic,
                    language=name.language)
            ownership = owner.current_translated() if owner.session.legacy else None
            if ownership:
                resolved, bold, italic = owner.resolve(name, values.get("origbold", False), values.get("origitalics", False))
                primary = owner.load_font(resolved)
                fallback_path = owner.fallback_path(ownership)
                fallback = owner.load_font(fallback_path) if fallback_path else None
                if (primary is not None and float(values.get("size", 20)) <= _ZSR_MAX_SHAPED_SIZE
                        and (ownership == "live" or
                             owner.needs_shaping(resolved, owner.translated_values(owner.active[-1])))):
                    return owner.shaped_font(primary, fallback, values.get("size", 20), bold, italic,
                        values.get("expand", 0), True, values.get("underline", False),
                        values.get("origbold", False), values.get("origitalics", False),
                        language=owner.text_language(ownership))
            return original(*args, **kwargs)

        self.bind(self.font_module, "get_font", get_font)
        self.install_wait_indicator_scaling()
        original_free_memory = getattr(self.font_module, "free_memory", None)
        if callable(original_free_memory):
            def free_memory(*args, **kwargs):
                if owner.engine_image_fonts is not None:
                    owner.clear_scaled_caches()
                return original_free_memory(*args, **kwargs)

            self.bind(self.font_module, "free_memory", free_memory)
        if self.session.legacy:
            if getattr(self.text_module, "get_font", None) is original:
                self.bind(self.text_module, "get_font", get_font)
            self.install_legacy_metrics()
            self.install_legacy_bidi()
        else:
            glyph = getattr(getattr(getattr(self.renpy, "text", None), "textsupport", None), "Glyph", None)
            if glyph is None:
                glyph = getattr(getattr(self.text_module, "textsupport", None), "Glyph", None)
            if glyph is not None:
                self.glyph_type = type("_ZSTShapedGlyph", (glyph,), {})
            self.install_segments()
            self.install_modern_bidi()
        return True

    def install_wait_indicator_scaling(self):
        character = getattr(self.renpy, "character", None)
        display_say = getattr(character, "display_say", None)
        transform = getattr(getattr(self.renpy, "store", None), "Transform", None)
        signature = getattr(display_say, "__wrapped__", display_say)
        code = getattr(signature, "__code__", None) or getattr(signature, "func_code", None)
        if code is None or not callable(transform):
            return
        parameters = code.co_varnames[:code.co_argcount]
        indicators = [(name, index) for index, name in enumerate(parameters)
                      if name in ("ctc", "ctc_pause", "ctc_timedpause")]
        if not indicators:
            return

        def scaled_say(*args, **kwargs):
            scale = self.session.text_scale
            if scale != 1:
                
                
                args = list(args)
                for name, index in indicators:
                    if index < len(args):
                        if args[index] is not None:
                            args[index] = transform(child=args[index], zoom=scale)
                    elif kwargs.get(name) is not None:
                        kwargs[name] = transform(child=kwargs[name], zoom=scale)
            return display_say(*args, **kwargs)

        self.bind(character, "display_say", scaled_say)

    def install_segments(self):
        segment_type = getattr(self.text_module, "TextSegment", None)
        original = getattr(segment_type, "subsegment", None)
        if not callable(original):
            return
        owner = self

        def subsegment(segment, text):
            translated = owner.translated_text(text)
            source = segment
            if translated:
                group = owner.group_for(segment.font, text)
                if group is not segment.font:
                    source = segment_type(segment)
                    source.font = group
            
            
            for current, part in original(source, _zst_string(text)):
                part = _zst_string(part)
                if not translated:
                    yield current, part
                    continue
                font_name, bold, italic = owner.resolve(current.font, current.bold, current.italic)
                flags = owner.covered(font_name, part)
                if flags is None:
                    
                    
                    yield current, part
                    continue
                complex_run = _zsr_complex(part)
                hb_available = getattr(owner.font_module, "hbfont", None) is not None and hasattr(current, "shaper")
                missing = not all(flags)
                fallback_name = owner.fallback_path(translated)
                fallback = owner.load_font(fallback_name) if fallback_name else None
                if complex_run and (not hb_available or missing) and owner.glyph_type is not None:
                    primary = owner.load_font(font_name)
                    if primary is not None:
                        clone = segment_type(current)
                        clone.font = _ZSTFontReference(font_name, owner, primary, fallback,
                                                       current.bold, current.italic,
                                                       language=owner.text_language(translated))
                        clone.bold = bold
                        clone.italic = italic
                        if hasattr(clone, "shaper"):
                            
                            
                            clone.shaper = "freetype"
                        yield clone, part
                        continue
                if not missing:
                    if complex_run and hb_available:
                        clone = segment_type(current)
                        clone.shaper = "harfbuzz"
                        yield clone, part
                    else:
                        yield current, part
                    continue
                if fallback is None:
                    owner.error = "The game font lacks translated characters and no usable fallback font is available."
                    yield current, part
                    continue
                
                
                upper = upper_flags = None
                if owner.caps_font(font_name):
                    upper = _zst_string(_zsr_uppercase(part, owner.text_language(translated)))
                    upper_flags = owner.covered(font_name, upper) if len(upper) == len(part) else None
                    if upper_flags is None:
                        upper = None
                runs = []
                
                
                fallback_face = _ZSTFallbackFace(fallback_name, font_name, bold, italic)
                for start, end in _zsr_words(part):
                    if all(flags[start:end]):
                        name, piece = font_name, part[start:end]
                    elif upper is not None and all(upper_flags[start:end]):
                        name, piece = font_name, upper[start:end]
                    else:
                        name, piece = fallback_face, (upper or part)[start:end]
                    if runs and runs[-1][0] is name:
                        runs[-1] = (name, runs[-1][1] + piece)
                    else:
                        runs.append((name, piece))
                for name, piece in runs:
                    clone = segment_type(current)
                    clone.font = name
                    if name is font_name:
                        clone.bold = bold
                        clone.italic = italic
                    if complex_run and hb_available:
                        clone.shaper = "harfbuzz"
                    yield clone, piece

        self.bind(segment_type, "subsegment", subsegment)

    def bidi_namespace(self, method):
        function = _zsr_function(method)
        source_globals = getattr(function, "__globals__", getattr(function, "func_globals", None))
        if source_globals is None or not callable(getattr(self.text_module, "log2vis", None)):
            return None
        namespace = dict(source_globals)
        namespace["renpy"] = _ZSTRenPyProxy(self.renpy,
            config=_ZSTRenPyProxy(self.renpy.config, rtl=True))
        return namespace

    def visual_paragraph(self, paragraph):
        owner = self
        
        
        
        
        scalars, segments, objects = [], [], {}
        for segment, content in paragraph:
            if not isinstance(content, _zst_string):
                return None
            if not content:
                
                
                
                
                objects[len(scalars)] = content
                scalars.append(0xFFFC)
                segments.append(segment)
                continue
            for start, end, code in _zsr_scalar_spans(content):
                scalars.append(code)
                segments.append(segment)
        if len(scalars) == len(objects):
            return None
        try:
            visual, mapping, rtl = owner.bidi(scalars)
        except Exception:
            owner.error = "The translated paragraph exceeded the bidi layout contract."
            return None
        runs = []
        for code, index in zip(visual, mapping):
            segment = segments[index]
            if index in objects:
                runs.append((segment, objects[index]))
                continue
            character = _zsr_struct.pack("<I", code).decode("utf-32-le")
            if runs and runs[-1][0] is segment and runs[-1][1]:
                runs[-1] = (segment, runs[-1][1] + character)
            else:
                runs.append((segment, character))
        return runs, bool(rtl)

    def install_modern_bidi(self):
        layout = getattr(self.text_module, "Layout", None)
        original = getattr(layout, "__init__", None)
        if not callable(original):
            return
        namespace = self.bidi_namespace(original)
        private = None if namespace is None else _zsr_clone_function(original, namespace)
        owner = self

        def initialize(instance, text, *args, **kwargs):
            owner.session.remember_text_displayable(text)
            owner.session.prepare_render(text)
            function = private if private is not None and owner.rtl(text) else original
            owner.active.append(text)
            try:
                try:
                    return function(instance, text, *args, **kwargs)
                except _ZST_RENDER_ERRORS as error:
                    
                    
                    
                    if not owner.session.recover_rendering(text, error):
                        raise
                    return original(instance, text, *args, **kwargs)
            finally:
                owner.active.pop()

        self.bind(layout, "__init__", initialize)
        original_paragraph = getattr(layout, "rtl_paragraph", None)
        if callable(original_paragraph) and callable(self.bidi):
            def rtl_paragraph(instance, paragraph):
                if not owner.active or not owner.rtl(owner.active[-1]):
                    return original_paragraph(instance, paragraph)
                result = owner.visual_paragraph(paragraph)
                return original_paragraph(instance, paragraph) if result is None else result
            self.bind(layout, "rtl_paragraph", rtl_paragraph)
        original_glyphs = getattr(layout, "glyphs_paragraph", None)
        if callable(original_glyphs) and callable(self.bidi):
            def glyphs_paragraph(instance, paragraph, direction):
                if not owner.active or not owner.rtl(owner.active[-1]):
                    return original_glyphs(instance, paragraph, direction)
                result = owner.visual_paragraph(paragraph)
                if result is None:
                    return original_glyphs(instance, paragraph, direction)
                runs, rtl = result
                holder_type = getattr(getattr(owner.renpy, "character", None), "CTCPauseHolder", None)
                if isinstance(holder_type, type):
                    for segment, content in runs:
                        holder = getattr(segment, "d", None)
                        if not content and isinstance(holder, holder_type):
                            
                            holder.set_rtl(bool(rtl))
                
                
                
                return [(segment, segment.glyphs(content, instance))
                        for segment, content in runs], rtl
            self.bind(layout, "glyphs_paragraph", glyphs_paragraph)
        create_segments = getattr(layout, "create_text_segments", None)
        if callable(create_segments):
            def scoped_segments(instance, text, *args, **kwargs):
                translated = owner.translated_text(text)
                owner.segment_scopes.append(translated)
                try:
                    
                    
                    return list(create_segments(instance, _zst_string(text), *args, **kwargs))
                finally:
                    owner.segment_scopes.pop()
            self.bind(layout, "create_text_segments", scoped_segments)

    def install_legacy_metrics(self):
        style = getattr(self.text_module, "TextStyle", None)
        original = getattr(style, "sizes", None)
        if not callable(original):
            return
        def sizes(instance, text):
            font = getattr(instance, "f", None)
            if isinstance(font, _ZSTShapedFont):
                run = font.run(text)
                width = instance.get_width(text)
                
                
                return width, max(int(run["ascent"] - run["descent"]), int(run["height"]), font.height)
            return original(instance, text)
        self.bind(style, "sizes", sizes)

    def install_legacy_bidi(self):
        text_type = getattr(self.text_module, "Text", None)
        original = getattr(text_type, "layout", None)
        if not callable(original):
            return
        namespace = self.bidi_namespace(original)
        if namespace is None:
            return
        
        
        for name, value in tuple(namespace.items()):
            function = _zsr_function(value)
            function_globals = getattr(function, "__globals__", getattr(function, "func_globals", None))
            if function_globals is getattr(_zsr_function(original), "__globals__", getattr(_zsr_function(original), "func_globals", None)):
                copied = _zsr_clone_function(function, namespace)
                if copied is not None:
                    namespace[name] = copied
        private = _zsr_clone_function(original, namespace)
        if private is None:
            return
        owner = self

        def layout(instance, *args, **kwargs):
            owner.session.prepare_render(instance)
            function = private if owner.rtl(instance) else original
            owner.active.append(instance)
            try:
                try:
                    return function(instance, *args, **kwargs)
                except _ZST_RENDER_ERRORS as error:
                    if not owner.session.recover_rendering(instance, error):
                        raise
                    return original(instance, *args, **kwargs)
            finally:
                owner.active.pop()

        self.bind(text_type, "layout", layout)

    def close(self):
        self.restore_scaled_caches()
        for owner, name, had_local, original, wrapper in reversed(self.bindings):
            if vars(owner).get(name) is wrapper:
                if had_local:
                    setattr(owner, name, original)
                else:
                    delattr(owner, name)
        self.bindings[:] = []
        self.reconfigure()
        self.active[:] = []
        self.segment_scopes[:] = []

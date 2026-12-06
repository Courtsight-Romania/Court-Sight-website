"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/* Fundalul animat al mărcii — „mesh drift”.
 *
 * Shaderul GLSL e copiat NEMODIFICAT din pachetul de design D
 * (assets/shared/mesh-drift.js), care l-a luat la rândul lui din site-ul live.
 * Un singur component, folosit cu trei rețete: `brand` în erou și la final,
 * `night` la securitate.
 *
 * Ce adaugă componentul peste shader:
 *  - Densitatea de pixeli: 2 pe ecran lat, 1,25 pe telefon (ca în notele D).
 *  - În afara ecranului bucla se oprește de tot; la fel când fila e ascunsă.
 *  - `prefers-reduced-motion`: un singur cadru, fără animație.
 *  - Fără WebGL (sau la pierderea contextului): secțiunea primește
 *    `md-fallback`, un gradient static din CSS. Nu rămâne o gaură.
 *  - Cursorul (doar unde există mouse): vârtejul din shader, cu prezență care
 *    crește și scade lin, ca în design.
 */

const FRAG = `// CourtSight "mesh drift" — fragment shader extracted verbatim (read-only) from https://courtsight.ro/ (ShaderFundal component), 2026-11-07.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
uniform vec4 u_scene;
uniform vec4 u_shape;
uniform vec4 u_surface;
uniform vec4 u_finish;
uniform vec4 u_transform;
uniform vec4 u_space;
uniform vec4 u_cursor;

#define u_resolution u_scene.xy
#define u_time u_scene.z
#define u_colorCount u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_paramA u_shape.z
#define u_warp u_shape.w
#define u_detail u_surface.x
#define u_contrast u_surface.y
#define u_brightness u_surface.z
#define u_saturation u_surface.w
#define u_hue u_finish.x
#define u_vignette u_finish.y
#define u_blur u_finish.z
#define u_grain u_finish.w
#ifdef GL_FRAGMENT_PRECISION_HIGH
#define u_seed u_transform.x
#else
#define u_seed mod(u_transform.x, 31.0)
#endif
#define u_rotate u_transform.y
#define u_drift u_transform.z
#define u_oklab u_transform.w
#define u_offset u_space.xy
#define u_mouse u_space.zw
#define u_cursorPresence u_cursor.x
#define u_cursorEffect u_cursor.y
#define u_cursorStrength u_cursor.z
#define u_cursorRadius u_cursor.w

float hash21(vec2 p) {
#ifndef GL_FRAGMENT_PRECISION_HIGH
  p = mod(p, 31.0);
#endif
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float grainHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    a *= 0.5;
  }
  return v;
}

vec3 hueRotate(vec3 col, float a) {
  const mat3 toYIQ = mat3(0.299, 0.596, 0.211,
                          0.587, -0.274, -0.523,
                          0.114, -0.322, 0.312);
  const mat3 toRGB = mat3(1.0, 1.0, 1.0,
                          0.956, -0.272, -1.106,
                          0.621, -0.647, 1.703);
  vec3 yiq = toYIQ * col;
  float ca = cos(a), sa = sin(a);
  yiq = vec3(yiq.x, yiq.y * ca - yiq.z * sa, yiq.y * sa + yiq.z * ca);
  return toRGB * yiq;
}

vec3 shade(vec2 uv, vec2 p, float t) {
  vec3 acc = u_colors[0] * 0.15;
  float total = 0.15;
  for (int i = 0; i < 8; i++) {
    if (float(i) >= u_colorCount) break;
    float fi = float(i);
    vec2 c = vec2(
      sin(t * (0.21 + fi * 0.071) + fi * 2.4 + u_seed),
      cos(t * (0.17 + fi * 0.093) + fi * 1.7)) * (0.45 + u_intensity * 0.35);
    float w = exp(-dot(p - c, p - c) * 6.0);
    acc += u_colors[i] * w;
    total += w;
  }
  return acc / total;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 screenUv = uv;
  vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy)
    / min(u_resolution.x, u_resolution.y);
  float cursorMask = 0.0;

  if (u_cursorPresence > 0.001) {
    vec2 cursor = (0.5 * u_mouse * u_resolution.xy)
      / min(u_resolution.x, u_resolution.y);
    vec2 cursorDelta = p - cursor;
    if (u_cursorEffect < 0.5) {
      p += cursor * u_cursorPresence * u_cursorStrength * 0.55;
    } else {
      float cursorDistance = length(cursorDelta);
      vec2 cursorDirection = cursorDelta / max(cursorDistance, 0.0001);
      cursorMask = u_cursorPresence
        * (1.0 - smoothstep(0.0, u_cursorRadius, cursorDistance));
      if (u_cursorEffect < 1.5) {
        p -= cursorDirection * cursorMask * u_cursorStrength * 0.24;
      } else if (u_cursorEffect < 2.5) {
        float cursorAngle = cursorMask * u_cursorStrength * 2.2;
        float cc = cos(cursorAngle), cs = sin(cursorAngle);
        p = cursor + mat2(cc, -cs, cs, cc) * cursorDelta;
      } else if (u_cursorEffect < 3.5) {
        float ripple = sin(
          cursorDistance / max(u_cursorRadius, 0.001) * 18.0 - u_time * 5.0);
        p -= cursorDirection * ripple * cursorMask * u_cursorStrength * 0.07;
      }
    }
  }

  uv = p * min(u_resolution.x, u_resolution.y) / u_resolution.xy + 0.5;
  p *= u_scale;
  if (abs(u_rotate) > 0.0001) {
    float cr = cos(u_rotate), sr = sin(u_rotate);
    p = mat2(cr, -sr, sr, cr) * p;
  }
  p += u_offset;
  if (u_drift > 0.0001)
    p += u_drift * vec2(sin(u_time * 0.31), cos(u_time * 0.23));
  if (u_warp > 0.0) {
    p += u_warp * (vec2(
      fbm(p * u_detail + u_seed),
      fbm(p * u_detail + vec2(5.2, 1.3))) - 0.5);
  }
  vec3 col = shade(uv, p, u_time);
  if (abs(u_contrast - 1.0) > 0.0001)
    col = (col - 0.5) * u_contrast + 0.5;
  if (abs(u_saturation - 1.0) > 0.0001) {
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(vec3(luma), col, u_saturation);
  }
  if (abs(u_hue) > 0.0001)
    col = hueRotate(col, u_hue);
  if (abs(u_brightness) > 0.0001)
    col += u_brightness;
  if (u_vignette > 0.0001) {
    float vd = length(screenUv - 0.5) * 1.41421356;
    col *= 1.0 - u_vignette * smoothstep(0.35, 1.0, vd);
  }
  if (u_grain > 0.0001)
    col += (grainHash(
      gl_FragCoord.xy + vec2(u_seed * 17.0, u_seed * 31.0)) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const VERT = `attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.0,1.0);}`;

type RGB = [number, number, number];
type Preset = {
  colors: RGB[];
  shape: [number, number, number, number];
  surface: [number, number, number, number];
  finish: [number, number, number, number];
  seed: number;
  speed: number;
};

function hex(h: string): RGB {
  h = h.replace("#", "");
  return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
}

/* Valorile din design, neschimbate. `brand` = rețeta exactă a site-ului live. */
const PRESETS: Record<"brand" | "night" | "ink", Preset> = {
  brand: {
    colors: [
      [0.012, 0.071, 0.055],
      [0.055, 0.486, 0.353],
      [0.486, 0.898, 0.467],
      [0.957, 1, 0.78],
    ],
    shape: [1.16, 0.34, 0.5, 0],
    surface: [2.4, 1.16, 0, 1],
    finish: [0, 0, 0, 0.09],
    seed: 1453,
    speed: 0.73,
  },
  night: {
    colors: ["#010806", "#03120E", "#033825", "#0A5237"].map(hex),
    shape: [1.05, 0.3, 0.5, 0],
    surface: [2.4, 1.1, 0, 1],
    finish: [0, 0.35, 0, 0.11],
    seed: 1453,
    speed: 0.5,
  },
  ink: {
    colors: ["#033825", "#05452D", "#0A5237", "#C8DEDD"].map(hex),
    shape: [1.2, 0.3, 0.5, 0],
    surface: [2.4, 1.05, 0, 1],
    finish: [0, 0.15, 0, 0.07],
    seed: 211,
    speed: 0.6,
  },
};

export type MeshPreset = keyof typeof PRESETS;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error("mesh-drift:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function MeshDrift({
  preset = "brand",
  cursor = false,
  startAt = 0,
  className,
  children,
}: {
  preset?: MeshPreset;
  cursor?: boolean;
  /** Secunda din animație de la care pornește (fiecare secțiune arată alt cadru). */
  startAt?: number;
  className: string;
  children?: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const cv = canvasRef.current;
    if (!host || !cv) return;
    const P = PRESETS[preset];

    const gl = cv.getContext("webgl", { antialias: false, alpha: false }) as WebGLRenderingContext | null;
    if (!gl) {
      setFallback(true);
      return;
    }
    const v = compile(gl, gl.VERTEX_SHADER, VERT);
    const f = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const pr = v && f ? gl.createProgram() : null;
    if (!v || !f || !pr) {
      setFallback(true);
      return;
    }
    gl.attachShader(pr, v);
    gl.attachShader(pr, f);
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      console.error("mesh-drift:", gl.getProgramInfoLog(pr));
      setFallback(true);
      return;
    }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const ap = gl.getAttribLocation(pr, "a_pos");
    gl.enableVertexAttribArray(ap);
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(pr, n);
    const cols = new Float32Array(24);
    P.colors.forEach((c, i) => cols.set(c, i * 3));
    gl.uniform3fv(U("u_colors[0]"), cols);
    gl.uniform4f(U("u_shape"), ...P.shape);
    gl.uniform4f(U("u_surface"), ...P.surface);
    gl.uniform4f(U("u_finish"), ...P.finish);
    gl.uniform4f(U("u_transform"), P.seed, 0, 0, 0);
    const uScene = U("u_scene");
    const uSpace = U("u_space");
    const uCursor = U("u_cursor");

    const mob = window.matchMedia("(max-width:860px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let W = 1;
    let H = 1;
    let mx = 0;
    let my = 0;
    let pres = 0;
    let target = 0;

    function size() {
      const d = Math.min(mob.matches ? 1.25 : 2, window.devicePixelRatio || 1);
      const r = host!.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * d));
      H = Math.max(1, Math.round(r.height * d));
      if (cv!.width !== W || cv!.height !== H) {
        cv!.width = W;
        cv!.height = H;
      }
      gl!.viewport(0, 0, W, H);
    }
    const t0 = performance.now() - startAt * 1000;
    function draw(sec: number) {
      pres += (target - pres) * 0.06;
      gl!.uniform4f(uScene, W, H, P.speed * sec, P.colors.length);
      gl!.uniform4f(uSpace, 0, 0, mx, my);
      gl!.uniform4f(uCursor, pres, 2, 0.65, 0.46);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    let raf: number | null = null;
    let visible = true;
    let lost = false;
    const frame = () => {
      draw((performance.now() - t0) / 1000);
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    };
    const sync = () => {
      const run = visible && !document.hidden && !rm.matches && !lost;
      if (run && raf === null) raf = requestAnimationFrame(frame);
      if (!run) stop();
    };

    size();
    draw(startAt);
    sync();

    const io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
      sync();
    });
    io.observe(host);
    const onResize = () => {
      size();
      if (raf === null && !lost) draw(rm.matches ? startAt : (performance.now() - t0) / 1000);
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      stop();
      setFallback(true);
    };
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", sync);
    rm.addEventListener("change", sync);
    cv.addEventListener("webglcontextlost", onLost);

    /* Vârtejul urmează cursorul în toată secțiunea (fundalul stă sub text,
       deci evenimentele se ascultă pe secțiunea-părinte). */
    const area = host.parentElement ?? host;
    const fine = window.matchMedia("(pointer:fine)").matches;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      my = -(((e.clientY - r.top) / r.height) * 2 - 1);
      target = 1;
    };
    const onLeave = () => {
      target = 0;
    };
    if (cursor && fine) {
      area.addEventListener("pointermove", onMove);
      area.addEventListener("pointerleave", onLeave);
    }

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", sync);
      rm.removeEventListener("change", sync);
      cv.removeEventListener("webglcontextlost", onLost);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      gl.deleteProgram(pr);
      gl.deleteShader(v);
      gl.deleteShader(f);
      gl.deleteBuffer(buf);
    };
  }, [preset, cursor, startAt]);

  return (
    <div ref={hostRef} className={fallback ? `${className} md-fallback` : `${className} md-live`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        hidden={fallback}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: fallback ? "none" : "block", zIndex: 0 }}
      />
      {children}
    </div>
  );
}

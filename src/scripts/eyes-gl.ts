// Procedural cat eyes in the dark: one full-screen fragment shader.
// Everything is drawn in CSS pixels times the device ratio, with y pointing up.

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uCenter;
uniform float uSize;
uniform vec2 uGaze;
uniform float uPupil;
uniform float uBlink;
uniform float uZoom;
uniform float uFog;
uniform float uGlow;
uniform vec2 uMouse;
uniform float uFocus;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

// Rounded box distance, for the screen-shaped catchlight.
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

// One eye. p is in eye units: x spans the almond from -1 to 1.
// side is -1 for the left eye and 1 for the right one; the outer corner lifts.
vec4 eye(vec2 p, float side, float aa, out float glow) {
  float x = p.x;
  float y = p.y - 0.16 * x * side;
  float ax = abs(x);
  // Inner corners are pointier than outer ones.
  float inner = step(0.0, -x * side);
  float shape = pow(max(1.0 - ax * ax, 0.0), mix(0.72, 0.95, inner));
  float h = 0.74 * shape;
  float upper = mix(h, -h * 0.82, uBlink);
  float lower = -h * 0.92;

  float dUp = upper - y;
  float dLo = y - lower;
  float inside = smoothstep(0.0, aa, dUp) * smoothstep(0.0, aa, dLo) * smoothstep(1.0, 1.0 - aa, ax);

  // Glow around the opening: the tapetum's eyeshine.
  float edge = max(max(-dUp, -dLo), ax - 1.0);
  glow = exp(-max(edge, 0.0) * 3.2) * (1.0 - uBlink * 0.85);

  vec2 q = vec2(x, y) - uGaze * vec2(0.34, 0.2);
  float r = length(q) / 0.86;
  float a = atan(q.y, q.x);

  // Iris: gold around the pupil, green in the middle, mint at the rim.
  float fib = noise(vec2(a * 9.0, r * 5.0)) * 0.6 + noise(vec2(a * 31.0, r * 13.0)) * 0.4;
  vec3 gold = vec3(0.96, 0.86, 0.36);
  vec3 green = vec3(0.56, 0.9, 0.38);
  vec3 mint = vec3(0.32, 0.93, 0.76);
  vec3 rim = vec3(0.02, 0.2, 0.18);
  vec3 col = mix(gold, green, smoothstep(0.12, 0.5, r));
  col = mix(col, mint, smoothstep(0.45, 0.85, r));
  col *= 0.62 + 0.62 * fib;
  col = mix(col, rim, smoothstep(0.82, 1.08, r));

  // Slit pupil. uPupil 0 is a hairline slit, 1 a wide almond.
  float pw = mix(0.035, 0.36, uPupil);
  float ph = mix(0.98, 0.62, uPupil);
  float pd = abs(q.x) / pw + pow(abs(q.y) / ph, 2.2);
  float pupil = 1.0 - smoothstep(1.0 - aa * 6.0 / pw * 0.08, 1.0, pd);
  vec3 pupilCol = vec3(0.0, 0.012, 0.012) + vec3(0.0, 0.05, 0.04) * (1.0 - pd);
  col = mix(col, pupilCol, pupil);
  // A darker collar hugging the pupil makes it read sharper.
  col *= mix(0.55, 1.0, smoothstep(1.0, 1.35, pd));

  // Lid shadow and wet rim.
  col *= mix(0.25, 1.0, smoothstep(0.0, 0.3, dUp));
  col *= mix(0.55, 1.0, smoothstep(0.0, 0.12, dLo));

  // Catchlight: a tiny lit screen reflected on the cornea.
  vec2 c = vec2(x, y) - vec2(-0.3, 0.22);
  float hl = 1.0 - smoothstep(0.0, aa * 3.0, sdBox(c, vec2(0.085, 0.055), 0.03));
  float hl2 = exp(-dot(vec2(x, y) - vec2(0.28, -0.24), vec2(x, y) - vec2(0.28, -0.24)) * 60.0) * 0.35;
  col += vec3(0.9, 1.0, 0.97) * hl * 0.85 * (1.0 - uBlink) + hl2;

  return vec4(col, inside);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uRes;
  float sep = 1.42;

  // The dive: zoom into the left pupil.
  vec2 focus = uCenter + vec2(-sep * uSize, 0.0) + uGaze * vec2(0.34, 0.2) * uSize;
  float z = exp(uZoom * 5.2);
  vec2 pz = focus + (frag - focus) / z;

  // Night: deep ink, a teal haze rising from the ground, slow fog.
  vec3 col = mix(vec3(0.02, 0.05, 0.055), vec3(0.008, 0.016, 0.02), smoothstep(0.0, 0.85, uv.y));
  float t = uTime * 0.018;
  float fog = fbm(vec2(uv.x * 2.2 + t, uv.y * 3.4 - t * 0.6));
  float fog2 = fbm(vec2(uv.x * 4.0 - t * 1.4, uv.y * 2.0 + 3.0));
  col += vec3(0.02, 0.075, 0.07) * fog * fog2 * 2.2 * (1.0 - uv.y * 0.7) * uFog;

  // Dust motes catching the eyeshine.
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float scale = 26.0 + fl * 22.0;
    vec2 g = (frag / uRes.y) * scale + vec2(uTime * (0.08 + fl * 0.05), -uTime * (0.05 + fl * 0.03));
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash(id + fl * 17.0);
    if (h > 0.86) {
      vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5;
      float d = length(f - o * 0.6);
      float tw = 0.5 + 0.5 * sin(uTime * (1.0 + h * 3.0) + h * 40.0);
      col += vec3(0.5, 0.95, 0.85) * smoothstep(0.06 - fl * 0.012, 0.0, d) * tw * (0.1 + 0.06 * (2.0 - fl)) * uFog;
    }
  }

  // The visitor's own light: a faint pool around the cursor.
  float md = length(frag - uMouse) / uRes.y;
  col += vec3(0.05, 0.12, 0.11) * exp(-md * md * 18.0) * 0.6 * uFog;

  // Eyes.
  float aa = 1.6 / (uSize * z);
  float glowSum = 0.0;
  for (int i = 0; i < 2; i++) {
    float side = i == 0 ? -1.0 : 1.0;
    vec2 c = uCenter + vec2(side * sep * uSize, 0.0);
    vec2 p = (pz - c) / uSize;
    float g;
    vec4 e = eye(p, side, aa, g);
    glowSum += g;
    col = mix(col, e.rgb * uGlow, e.a);
  }
  vec3 shine = mix(vec3(0.3, 0.95, 0.78), vec3(0.95, 0.85, 0.4), 0.15);
  col += shine * glowSum * 0.16 * uGlow * (1.0 + uFocus * 0.6);

  // Fade to pure pupil black at the end of the dive.
  col = mix(col, vec3(0.0, 0.012, 0.012), smoothstep(0.82, 1.0, uZoom));

  // Vignette and grain.
  vec2 v = uv - 0.5;
  col *= 1.0 - dot(v, v) * 0.9;
  col += (hash(frag + fract(uTime) * 100.0) - 0.5) * 0.018;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

export interface EyeState {
  centerX: number; // CSS px from left
  centerY: number; // CSS px from top
  size: number; // CSS px, half-width of one eye
  gazeX: number; // -1..1, right is positive
  gazeY: number; // -1..1, up is positive
  pupil: number;
  blink: number;
  zoom: number;
  fog: number;
  glow: number;
  focus: number;
  mouseX: number;
  mouseY: number;
}

export class EyesRenderer {
  private gl: WebGLRenderingContext;
  private program: WebGLProgram;
  private uniforms: Record<string, WebGLUniformLocation | null> = {};
  private dpr = 1;
  private width = 0;
  private height = 0;
  readonly canvas: HTMLCanvasElement;

  static create(canvas: HTMLCanvasElement): EyesRenderer | null {
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return null;
    try {
      return new EyesRenderer(canvas, gl);
    } catch {
      return null;
    }
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGLRenderingContext) {
    this.canvas = canvas;
    this.gl = gl;
    const program = gl.createProgram()!;
    gl.attachShader(program, this.compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, this.compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) ?? "link failed");
    }
    this.program = program;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    for (const name of [
      "uRes", "uTime", "uCenter", "uSize", "uGaze", "uPupil", "uBlink",
      "uZoom", "uFog", "uGlow", "uMouse", "uFocus",
    ]) {
      this.uniforms[name] = gl.getUniformLocation(program, name);
    }
  }

  private compile(type: number, source: string): WebGLShader {
    const gl = this.gl;
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "compile failed");
    }
    return shader;
  }

  resize(width: number, height: number, maxRatio = 1.6, maxPixels = 2_800_000) {
    // Cap the pixel count too: a 5K display at full ratio would shade 14 M pixels a frame.
    const budget = Math.sqrt(maxPixels / Math.max(1, width * height));
    this.dpr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, maxRatio, budget));
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * this.dpr);
    this.canvas.height = Math.round(height * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  render(time: number, s: EyeState) {
    const gl = this.gl;
    const u = this.uniforms;
    const d = this.dpr;
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uTime, time);
    gl.uniform2f(u.uCenter, s.centerX * d, (this.height - s.centerY) * d);
    gl.uniform1f(u.uSize, s.size * d);
    gl.uniform2f(u.uGaze, s.gazeX, s.gazeY);
    gl.uniform1f(u.uPupil, s.pupil);
    gl.uniform1f(u.uBlink, s.blink);
    gl.uniform1f(u.uZoom, s.zoom);
    gl.uniform1f(u.uFog, s.fog);
    gl.uniform1f(u.uGlow, s.glow);
    gl.uniform1f(u.uFocus, s.focus);
    gl.uniform2f(u.uMouse, s.mouseX * d, (this.height - s.mouseY) * d);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}

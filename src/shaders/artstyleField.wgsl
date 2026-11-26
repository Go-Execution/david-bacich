struct Params {
  time: f32,
  mode: f32,
  pointer: vec2f,
  texel: vec2f,
  pad0: vec2f,
  c1: vec4f,
  c2: vec4f,
  c3: vec4f,
}

@group(0) @binding(0) var<uniform> params: Params;

fn hash21(p: vec2f) -> f32 {
  var q = fract(p * vec2f(123.34, 456.21));
  q += dot(q, q + 45.32);
  return fract(q.x * q.y);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  let a = hash21(i);
  let b = hash21(i + vec2f(1.0, 0.0));
  let c = hash21(i + vec2f(0.0, 1.0));
  let d = hash21(i + vec2f(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

fn fbm(p_in: vec2f) -> f32 {
  var v = 0.0;
  var a = 0.5;
  var p = p_in;
  let rot = mat2x2f(0.8, -0.6, 0.6, 0.8);
  for (var i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2f(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let aspect = params.texel.y / max(params.texel.x, 0.0001);
  var p = (uv - 0.5) * vec2f(aspect, 1.0) * 2.4;
  let mouse = (params.pointer - 0.5) * vec2f(aspect, 1.0) * 2.4;
  let dist = length(p - mouse);
  let swirl = exp(-dist * 2.1) * 1.15;
  let angle = swirl * sin(params.time * 1.4 + dist * 3.0);
  let ca = cos(angle);
  let sa = sin(angle);
  p = mat2x2f(ca, -sa, sa, ca) * (p - mouse) + mouse;

  let t = params.time * 0.35;
  var pattern = 0.0;
  var accentMask = 0.0;

  if (params.mode < 0.5) {
    // Mode 0: Chromatic Riot (chunky impasto swirls)
    let q = vec2f(fbm(p + vec2f(t, -t * 0.6)), fbm(p + vec2f(4.2, 1.3 - t * 0.5)));
    pattern = fbm(p * 1.4 + 2.6 * q);
    accentMask = smoothstep(0.56, 0.74, sin(pattern * 11.0 + t * 2.0) * 0.5 + 0.5);
  } else if (params.mode < 1.5) {
    // Mode 1: Outside The Crate (compartmentalized geometric box grid)
    let cell = floor(p * 3.2);
    let local = fract(p * 3.2) - 0.5;
    let id = hash21(cell);
    let wave = sin(t * 2.2 + id * 6.2831) * 0.5 + 0.5;
    let ring = smoothstep(0.42, 0.36, max(abs(local.x), abs(local.y)));
    let inner = smoothstep(0.26, 0.18, length(local));
    pattern = clamp(ring * (0.35 + 0.65 * id), 0.0, 1.0);
    accentMask = inner * wave;
  } else if (params.mode < 2.5) {
    // Mode 2: Acid Botanicals (organic leaf vein interference)
    let r = length(p);
    let theta = atan2(p.y, p.x);
    let veins = abs(sin(theta * 5.0 + fbm(p * 2.0 + t) * 4.5));
    pattern = fbm(p * 1.8 - vec2f(0.0, t * 0.8)) * 0.7 + veins * 0.35;
    accentMask = smoothstep(0.78, 0.94, veins);
  } else {
    // Mode 3: Riso & Holo Editions (halftone diffraction waves)
    let dots = sin(p.x * 28.0 + t * 3.0) * sin(p.y * 28.0 - t * 2.4);
    let band = fbm(p * 1.5 + vec2f(t * 0.7, t * 0.4));
    pattern = band;
    accentMask = smoothstep(0.25, 0.75, dots * band + 0.35);
  }

  let baseDark = vec3f(0.039, 0.039, 0.047);
  var col = mix(baseDark, params.c1.rgb, smoothstep(0.18, 0.78, pattern) * 0.85);
  col = mix(col, params.c2.rgb, smoothstep(0.45, 0.88, pattern) * 0.72);
  col = mix(col, params.c3.rgb, accentMask * 0.78);

  // Subtle vignette so foreground cards & typography remain crystal clear
  let vig = 1.0 - smoothstep(0.45, 1.55, length((uv - 0.5) * 1.6));
  col = mix(baseDark, col, 0.38 + 0.62 * vig);

  return vec4f(col, 1.0);
}

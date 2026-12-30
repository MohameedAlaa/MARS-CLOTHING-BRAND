/**
 * The planet: one lit sphere, drawn by the graphics card.
 * planet.webp holds two maps, brightness above and height below.
 */
const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";
const FRAGMENT = `
precision highp float;
uniform sampler2D map;
uniform vec2 centre;
uniform float radius, spin;
uniform vec3 sun;
const float PI = 3.14159265;

vec2 place(vec3 n) {
  return vec2(fract(atan(n.x, n.z) / (2. * PI) + spin), .5 + asin(clamp(n.y, -1., 1.)) / PI);
}
float tone(vec2 at) { return texture2D(map, vec2(at.x, .502 + at.y * .496)).r; }
float height(vec2 at) { return texture2D(map, vec2(at.x, .002 + at.y * .496)).r; }

void main() {
  vec2 q = (gl_FragCoord.xy - centre) / radius;
  float d = length(q);
  float edge = 1.5 / radius;
  // A thin layer of dust catches the light just outside the disc.
  vec3 rim = vec3(q / max(d, .001), 0.);
  float air = exp(-max(d - 1., 0.) * 26.) * smoothstep(-.15, .9, dot(rim, sun)) * .38;
  if (d > 1. + edge) {
    gl_FragColor = vec4(vec3(1., .6, .4) * air, air);
    return;
  }
  vec3 n = vec3(q, sqrt(max(1. - d * d, 0.)));
  float tilt = .42;
  mat2 lean = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt));
  vec3 m = n;
  m.xy = lean * m.xy;
  vec2 at = place(m);

  // Slopes towards the sun are brighter.
  vec3 s = sun;
  s.xy = lean * s.xy;
  float step = .0028;
  float slope = height(at) - height(place(normalize(m + s * step)));
  float day = dot(n, sun);
  float light = smoothstep(-.06, .95, day) * (1. + clamp(slope * 13., -.8, 1.1) * smoothstep(1., .2, day));

  float t = tone(at);
  vec3 ground = mix(vec3(.2, .065, .04), vec3(.62, .23, .1), smoothstep(.05, .5, t));
  ground = mix(ground, vec3(.93, .56, .34), smoothstep(.45, .95, t));
  vec3 colour = ground * light * 1.2 + vec3(.05, .036, .1);
  colour += vec3(.95, .45, .25) * pow(max(1. - n.z, 0.), 3.5) * smoothstep(-.1, .6, day) * .5;
  float inside = 1. - smoothstep(1. - edge, 1. + edge, d);
  gl_FragColor = vec4(mix(vec3(1., .6, .4) * air, colour, inside), max(inside, air));
}`;

/**
 * Draws on `canvas` until stopped. `frame(seconds)` says where things are:
 * { x, y, radius } as fractions of the canvas (radius of its shorter side) and `sun`, a direction.
 * Resolves with a stop function, or null where WebGL or the map is missing.
 */
export async function drawPlanet(canvas, frame, { onReady } = {}) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const map = new Image();
  map.src = "/img/planet.webp";
  try {
    await map.decode();
  } catch {
    return null;
  }

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, map);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const at = Object.fromEntries(
    ["centre", "radius", "spin", "sun"].map((name) => [name, gl.getUniformLocation(program, name)]),
  );
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let start;
  let request = 0;

  const draw = (now) => {
    start ??= now;
    const seconds = still ? 60 : (now - start) / 1000;
    const scale = Math.min(devicePixelRatio, 1.75);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const { x, y, radius, sun } = frame(seconds, width / height);
    const length = Math.hypot(...sun);
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at.centre, x * width, (1 - y) * height);
    gl.uniform1f(at.radius, radius * Math.min(width, height));
    gl.uniform1f(at.spin, 0.12 + seconds * 0.006);
    gl.uniform3f(at.sun, sun[0] / length, sun[1] / length, sun[2] / length);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still) request = requestAnimationFrame(draw);
  };

  // Only while it can be seen.
  const watcher = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(request);
    if (entry.isIntersecting) request = requestAnimationFrame(draw);
  });
  watcher.observe(canvas);
  onReady?.();
  return () => {
    watcher.disconnect();
    cancelAnimationFrame(request);
  };
}

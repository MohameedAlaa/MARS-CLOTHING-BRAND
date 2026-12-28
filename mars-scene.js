/* ==========================================================================
   MARS — THREE.JS WEBGL HERO SCENE (mars-scene.js)
   Interactive Martian atmospheric dust & red-silk procedural particle wave
   with graceful offline / no-WebGL fallback and prefers-reduced-motion support.
   ========================================================================== */

const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

async function initMarsScene() {
  const canvas = document.getElementById('mars-canvas');
  if (!canvas) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch (_err) {
    // Offline or CDN blocked — CSS radial Martian horizon background remains active seamlessly.
    canvas.dataset.fallback = 'css';
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_err) {
    canvas.dataset.fallback = 'no-webgl';
    return;
  }

  const host = canvas.parentElement || document.body;
  const getSize = () => ({
    width: Math.max(host.clientWidth, 320),
    height: Math.max(host.clientHeight, 320)
  });

  const { width, height } = getSize();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x080707, 0.045);

  const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
  camera.position.set(0, 2.35, 11.4);
  camera.lookAt(0, -0.3, 0);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  /* ---- 1. Procedural Martian Red-Silk Particle Wave ---- */
  const cols = width < 700 ? 74 : 112;
  const rows = width < 700 ? 44 : 68;
  const count = cols * rows;

  const basePositions = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  const colorVoidRust = new THREE.Color('#4a170e');
  const colorRust = new THREE.Color('#c84b31');
  const colorBronze = new THREE.Color('#b89166');
  const colorBone = new THREE.Color('#f4efe8');
  const tempColor = new THREE.Color();

  const spanX = 24;
  const spanZ = 15;
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    const v = r / (rows - 1);
    const z = (v - 0.5) * spanZ;
    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      const x = (u - 0.5) * spanX;

      basePositions[idx * 3] = x;
      basePositions[idx * 3 + 1] = 0;
      basePositions[idx * 3 + 2] = z;

      positions[idx * 3] = x;
      positions[idx * 3 + 1] = 0;
      positions[idx * 3 + 2] = z;

      // Gradient from deep Martian shadow to rust-vermilion & brushed bronze crest
      const edgeFade = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
      const t = Math.min(1, Math.max(0, 0.25 + 0.75 * u * 0.8 + (1 - v) * 0.22));
      if (t < 0.55) {
        tempColor.copy(colorVoidRust).lerp(colorRust, t / 0.55);
      } else if (t < 0.88) {
        tempColor.copy(colorRust).lerp(colorBronze, (t - 0.55) / 0.33);
      } else {
        tempColor.copy(colorBronze).lerp(colorBone, (t - 0.88) / 0.12);
      }
      tempColor.multiplyScalar(0.55 + edgeFade * 0.65);

      colors[idx * 3] = tempColor.r;
      colors[idx * 3 + 1] = tempColor.g;
      colors[idx * 3 + 2] = tempColor.b;

      scales[idx] = 0.75 + Math.random() * 0.85;
      idx++;
    }
  }

  const waveGeometry = new THREE.BufferGeometry();
  waveGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  waveGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  waveGeometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

  const waveMaterial = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    uniforms: {
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uSize: { value: width < 700 ? 15.0 : 19.0 }
    },
    vertexShader: `
      attribute float aScale;
      varying vec3 vColor;
      varying float vAlpha;
      uniform float uPixelRatio;
      uniform float uSize;

      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);
        gl_PointSize = uSize * aScale * uPixelRatio * (5.2 / dist);
        vAlpha = smoothstep(26.0, 5.0, dist);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.05, d);
        gl_FragColor = vec4(vColor, glow * vAlpha * 0.72);
      }
    `
  });

  const wavePoints = new THREE.Points(waveGeometry, waveMaterial);
  wavePoints.position.set(0.8, -1.65, -0.6);
  wavePoints.rotation.x = 0.14;
  rootGroup.add(wavePoints);

  /* ---- 2. Ambient Atmospheric Dust Motes ---- */
  const dustCount = width < 700 ? 220 : 420;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustColors = new Float32Array(dustCount * 3);

  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 26;
    dustPositions[i * 3 + 1] = (Math.random() - 0.35) * 11;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;

    const c = Math.random() > 0.45 ? colorBronze : colorRust;
    dustColors[i * 3] = c.r;
    dustColors[i * 3 + 1] = c.g;
    dustColors[i * 3 + 2] = c.b;
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  dustGeo.setAttribute('color', new THREE.BufferAttribute(dustColors, 3));

  const dustMat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const dustField = new THREE.Points(dustGeo, dustMat);
  rootGroup.add(dustField);

  /* ---- 3. Subtle Orbital Martian Horizon Rings ---- */
  function createOrbitalRing(radius, colorHex, opacity, tiltX, tiltZ) {
    const segs = 128;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity
    });
    const ring = new THREE.Line(geo, mat);
    ring.rotation.x = tiltX;
    ring.rotation.z = tiltZ;
    return ring;
  }

  const ringOuter = createOrbitalRing(6.8, 0xb89166, 0.22, 1.24, -0.26);
  ringOuter.position.set(2.4, 0.35, -3.4);
  rootGroup.add(ringOuter);

  const ringInner = createOrbitalRing(4.6, 0xc84b31, 0.3, 1.18, 0.19);
  ringInner.position.set(2.4, 0.35, -3.4);
  rootGroup.add(ringInner);

  /* ---- Interaction State (Pointer + Scroll) ---- */
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollProgress = 0;
  let inViewport = true;
  let tabVisible = !document.hidden;
  let rafId = null;

  const canRun = () => inViewport && tabVisible;

  const onPointerMove = (e) => {
    pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  const onScroll = () => {
    const heroHeight = Math.max(host.clientHeight, 1);
    scrollProgress = Math.min(1.5, Math.max(0, window.scrollY / heroHeight));
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const updateWave = (elapsed) => {
    const posArr = waveGeometry.attributes.position.array;
    const mouseWave = pointer.x * 1.4;
    const scrollLift = scrollProgress * 1.35;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const bx = basePositions[ix];
      const bz = basePositions[ix + 2];

      // Multi-octave organic silk ribbon undulation
      const y1 = Math.sin(bx * 0.34 + elapsed * 0.65 + mouseWave * 0.4) * 0.92;
      const y2 = Math.cos(bz * 0.42 - elapsed * 0.48) * 0.68;
      const y3 = Math.sin((bx + bz) * 0.22 + elapsed * 0.35) * 0.45;
      const ridge = Math.exp(-Math.pow((bz + 1.2) * 0.22, 2)) * 0.7;

      posArr[ix + 1] = y1 + y2 + y3 + ridge - scrollLift * 0.4;
    }

    waveGeometry.attributes.position.needsUpdate = true;
  };

  // Render composed frame immediately (guarantees crisp first frame & static reduced-motion frame)
  updateWave(1.8);
  renderer.render(scene, camera);

  if (prefersReducedMotion) {
    return;
  }

  const clock = new THREE.Clock();

  const animate = () => {
    if (!canRun()) {
      rafId = null;
      return;
    }

    const elapsed = clock.getElapsedTime() + 1.8;

    pointer.x += (pointer.targetX - pointer.x) * 0.045;
    pointer.y += (pointer.targetY - pointer.y) * 0.045;

    updateWave(elapsed);

    dustField.rotation.y = elapsed * 0.025 + pointer.x * 0.14;
    dustField.position.y = -scrollProgress * 1.2;

    ringOuter.rotation.y = elapsed * 0.08;
    ringInner.rotation.y = -elapsed * 0.11;

    camera.position.x = pointer.x * 0.85;
    camera.position.y = 2.35 - pointer.y * 0.55 - scrollProgress * 1.1;
    camera.position.z = 11.4 + scrollProgress * 2.2;
    camera.lookAt(0.4, -0.35 - scrollProgress * 0.5, 0);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  const syncLoop = () => {
    if (canRun() && !rafId) {
      clock.getDelta();
      rafId = requestAnimationFrame(animate);
    } else if (!canRun() && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    canvas.dataset.fallback = 'context-lost';
  });

  if (canRun()) {
    rafId = requestAnimationFrame(animate);
  }

  /* ---- Pause off-screen & handle resize cleanly ---- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(host);
  }

  document.addEventListener('visibilitychange', () => {
    tabVisible = !document.hidden;
    syncLoop();
  });

  window.addEventListener('resize', () => {
    const next = getSize();
    camera.aspect = next.width / next.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(next.width, next.height, false);
    waveMaterial.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMarsScene);
} else {
  initMarsScene();
}

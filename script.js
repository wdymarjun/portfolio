import * as THREE from './vendor/three.module.js';

const EMAIL = 'mail6arjun478@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/arjun-singh-682453378/';
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const netConn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const lowPowerMode = Boolean(
  reducedMotion ||
  (netConn && netConn.saveData) ||
  (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4) ||
  (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4 && !finePointer)
);
if (lowPowerMode) {
  document.documentElement.classList.add('low-power');
}

const CASES = [
  {
    kicker: 'SHIPPED PRODUCT 01 // WEBGL2 + AI',
    title: 'Inbox Quest',
    problem:
      'Email clients drown users in linear message queues with zero spatial hierarchy, turning daily triage into repetitive administrative friction.',
    bet:
      'Reframe inbox triage as a 3D arcade micro-experience paired with React 18 and Gemini Flash smart-reply synthesis plus a 100% reversible undo journal.',
    arch:
      'React 18 client workflows, Express backend APIs, Gemini Flash triage orchestration, and stateful undo snapshots deployed on Vercel.',
    outcome:
      'Eliminated deletion hesitation by structuring chaos into 3-minute triage sprints with zero accidental permanent loss.',
    live: 'https://indexquest.vercel.app/',
    repo: 'https://github.com/wdymarjun/inbox-quest',
    images: [
      { src: 'assets/inbox-hero.png', alt: 'Inbox Quest live launch interface' },
      { src: 'assets/inbox-gameplay.png', alt: 'Inbox Quest active triage gameplay view' },
      { src: 'assets/inbox-ai.png', alt: 'Inbox Quest Gemini Flash smart-reply triage panel' }
    ]
  },
  {
    kicker: 'SHIPPED PRODUCT 02 // AI WORKFLOW ORCHESTRATOR',
    title: 'The PaiGen A.I.',
    problem:
      'Prompt-to-product generation tools commonly split research, copywriting, and visual layout across disconnected single-turn chat boxes.',
    bet:
      'Design a deterministic multi-stage AI pipeline with context compression and strict JSON schema contracts so outputs compose cleanly.',
    arch:
      'Structured prompt state machine, compressed context memory buffers, schema validation checkpoints, and composable output adapters.',
    outcome:
      'Delivered repeatable structured AI decisioning instead of brittle conversational sprawl.',
    live: null,
    repo: 'https://github.com/wdymarjun/The-PaiGen-A.I.',
    images: [
      { src: 'assets/paigen-product-3d.jpg', alt: 'The PaiGen A.I. 3D glass prism orchestrator visual' }
    ]
  },
  {
    kicker: 'SHIPPED PRODUCT 03 // REAL-TIME TELEMETRY',
    title: 'Wi-Fi Boost Guard',
    problem:
      'Non-technical users experience packet loss, jitter spikes, and DNS stalls during calls or games without actionable root-cause visibility.',
    bet:
      'Distill complex Python socket and DNS telemetry toggles into one-click intent presets (Gaming, Video, Lockdown) inside a calm command interface.',
    arch:
      'Asynchronous Python socket probes, real-time DNS health checks, telemetry buffers, and a responsive web companion deployed on Vercel.',
    outcome:
      'Shipped live network utility translating raw jitter metrics into instant user-safe intent presets.',
    live: 'https://wifi-booster.vercel.app',
    repo: 'https://github.com/wdymarjun/wifi-booster',
    images: [
      { src: 'assets/wifi-hero.jpg', alt: 'Wi-Fi Boost Guard hero diagnostic overview' },
      { src: 'assets/wifi-telemetry.jpg', alt: 'Wi-Fi Boost Guard live telemetry diagnostics' },
      { src: 'assets/wifi-gaming.jpg', alt: 'Wi-Fi Boost Guard low-latency gaming route panel' }
    ]
  },
  {
    kicker: 'SHIPPED PRODUCT 04 // SPATIAL 3D + LUAU',
    title: 'ASC Spatial 3D',
    problem:
      'Large atmospheric multiplayer 3D worlds easily stall client memory budgets and drift out of state sync across concurrent players.',
    bet:
      'Pair strict client streaming budgets and custom Luau replication cadence with a 24/7 in-world AI guide and companion web portal.',
    arch:
      'Deterministic Luau state synchronization across replicated rooms, aggressive asset LOD streaming, and a companion Vercel web companion.',
    outcome:
      'Reduced peak client memory footprint by -38% while holding <45ms Luau replication sync across active sessions.',
    live: 'https://asc-a-satanic-church.vercel.app/',
    repo: 'https://github.com/wdymarjun/ASC-A-Satanic-Church',
    images: [
      { src: 'assets/asc-hero.png', alt: 'ASC Spatial 3D web companion and world vista' },
      { src: 'assets/asc-archivist.png', alt: 'ASC archival lore and spatial interface' },
      { src: 'asc_main_preview.jpg', alt: 'ASC 3D environment architectural preview' }
    ]
  },
  {
    kicker: 'SHIPPED SYSTEM 05 // PYTHON + AI PIPELINES',
    title: 'Python AI Pipelines',
    problem:
      'High-volume disaster-relief and civic intake queues stall when raw unstructured reports require manual human sorting under 36-hour sprint pressure.',
    bet:
      'Build structured async Python LLM workflows paired with context-window compression and strict validation contracts so intake records resolve automatically.',
    arch:
      'Asynchronous Python worker queues, prompt routing pipelines, schema-enforced extraction stages, and decoupled client-server telemetry APIs.',
    outcome:
      'Accelerated emergency intake data synthesis by -65% with zero drop in extraction accuracy (HackPulse 4th Place · UEM Jaipur).',
    live: null,
    repo: 'https://github.com/wdymarjun',
    images: [
      { src: 'assets/python-pipeline-3d.jpg', alt: 'Python async AI pipeline precision obsidian render' }
    ]
  }
];

function announce(message) {
  const live = document.getElementById('liveStatus');
  if (live) live.textContent = message;
}

function getFocusable(container) {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.classList.contains('is-hidden') && el.offsetParent !== null);
}

function setBackgroundInert(isInert) {
  ['siteHeader', 'mainContent', 'siteFooter'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.inert = isInert;
  });
}

/* ==========================================================================
   1. Three.js Hero — Smoothed Obsidian & Brushed-Bronze Spike Wave + Dust
   Uses exponential frame-rate-independent decay (1 - exp(-k * dt)) and dense
   tessellation for silky 60Hz/120Hz fluidity without aliasing shimmer.
   ========================================================================== */
function initHeroWave() {
  const canvas = document.getElementById('heroWaveCanvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !lowPowerMode,
      alpha: true,
      powerPreference: lowPowerMode ? 'default' : 'high-performance'
    });
  } catch {
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, lowPowerMode ? 1 : 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 2.3, 5.7);
  camera.lookAt(0, -0.35, 0);

  const vertexShader = /* glsl */ `
    uniform float uTime;
    uniform float uScroll;
    uniform vec2 uMouse;
    varying vec2 vUv;
    varying float vHeight;
    varying vec3 vNormal;
    varying vec3 vWorldPos;

    float spikeCrest(vec2 p, float t, float scrollBoost, vec2 m) {
      float baseWave = sin(p.x * 0.8 + t * 0.42) * cos(p.y * 0.65 - t * 0.3) * 0.32;
      float razorRidge = (1.0 - abs(sin(p.x * 1.28 - p.y * 0.8 + t * 0.35))) * (0.24 + scrollBoost * 0.22);
      float harmonic = cos(length(p * 0.78) - t * 0.52) * 0.11;
      float dist = distance(p * vec2(0.14, 0.22), m);
      float ripple = exp(-dist * 2.8) * sin(dist * 9.5 - t * 2.1) * 0.24;
      return baseWave + razorRidge + harmonic + ripple;
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      float eps = 0.045;
      float h = spikeCrest(pos.xy, uTime, uScroll, uMouse);
      float hx = spikeCrest(pos.xy + vec2(eps, 0.0), uTime, uScroll, uMouse);
      float hy = spikeCrest(pos.xy + vec2(0.0, eps), uTime, uScroll, uMouse);

      pos.z += h;
      vHeight = h;

      vec3 tangentX = normalize(vec3(eps, 0.0, hx - h));
      vec3 tangentY = normalize(vec3(0.0, eps, hy - h));
      vec3 localNormal = normalize(cross(tangentX, tangentY));

      vNormal = normalize(normalMatrix * localNormal);
      vec4 worldPos = modelMatrix * vec4(pos, 1.0);
      vWorldPos = worldPos.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `;

  const fragmentShader = /* glsl */ `
    varying vec2 vUv;
    varying float vHeight;
    varying vec3 vNormal;
    varying vec3 vWorldPos;

    void main() {
      vec3 n = normalize(vNormal);
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 lightDir = normalize(vec3(0.52, 0.82, 0.44));
      vec3 rimDir = normalize(vec3(-0.7, 0.38, -0.45));

      float diff = max(dot(n, lightDir), 0.0);
      vec3 halfVec = normalize(lightDir + viewDir);
      float spec = pow(max(dot(n, halfVec), 0.0), 44.0);
      float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0) * max(dot(n, rimDir) * 0.5 + 0.5, 0.0);

      // Softly filtered architectural coordinate contours (zero harsh shimmer)
      float contourMask = smoothstep(0.12, 0.55, vUv.y) * (1.0 - smoothstep(0.75, 0.98, vUv.y));
      float lineGrid = smoothstep(0.935, 0.996, abs(sin(vUv.y * 84.0)));
      float fineX = smoothstep(0.955, 0.998, abs(sin(vUv.x * 108.0)));
      float contour = max(lineGrid, fineX * 0.42) * contourMask;

      vec3 charcoalBase = vec3(0.059, 0.063, 0.078);
      vec3 charcoalRidge = vec3(0.118, 0.125, 0.157);
      vec3 mustard = vec3(0.863, 0.651, 0.122);
      vec3 brightWhite = vec3(1.000, 0.992, 0.965);

      vec3 col = mix(charcoalBase, charcoalRidge, 0.28 + diff * 0.65);
      col = mix(col, mustard, clamp(diff * 0.24 + rim * 0.44, 0.0, 0.68));
      vec3 crestSheen = mix(mustard, brightWhite, smoothstep(0.45, 0.95, spec * 0.65 + vUv.x * 0.35));
      col += crestSheen * spec * 0.80;
      col += mix(mustard, brightWhite, 0.30) * contour * (0.28 + diff * 0.44);

      float edgeFade = smoothstep(0.0, 0.2, vUv.x) * (1.0 - smoothstep(0.8, 1.0, vUv.x));
      float depthFade = smoothstep(0.02, 0.24, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
      float alpha = clamp(edgeFade * depthFade * (0.24 + diff * 0.36 + spec * 0.52 + contour * 0.42), 0.0, 0.86);

      gl_FragColor = vec4(col, alpha);
    }
  `;

  const uniforms = {
    uTime: { value: 2.1 },
    uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) }
  };

  const segX = lowPowerMode ? 64 : 112;
  const segY = lowPowerMode ? 42 : 72;
  const geometry = new THREE.PlaneGeometry(17.5, 11, segX, segY);
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: false
  });

  const waveMesh = new THREE.Mesh(geometry, material);
  waveMesh.rotation.x = -Math.PI * 0.44;
  waveMesh.position.set(0, -0.82, 0);
  scene.add(waveMesh);

  const sparkCount = lowPowerMode ? 32 : 72;
  const sparkPositions = new Float32Array(sparkCount * 3);
  for (let i = 0; i < sparkCount; i++) {
    sparkPositions[i * 3] = (Math.random() - 0.5) * 12.5;
    sparkPositions[i * 3 + 1] = -0.35 + Math.random() * 3.5;
    sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 6.5;
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
  const sparkMat = new THREE.PointsMaterial({
    color: 0xdca61f,
    size: 0.045,
    transparent: true,
    opacity: 0.62,
    depthWrite: false
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  scene.add(sparks);

  function resize() {
    const rect = canvas.parentElement
      ? canvas.parentElement.getBoundingClientRect()
      : { width: window.innerWidth, height: window.innerHeight };
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  const targetMouse = new THREE.Vector2(0, 0);
  if (finePointer && !reducedMotion) {
    canvas.parentElement?.addEventListener(
      'pointermove',
      (e) => {
        const rect = canvas.getBoundingClientRect();
        targetMouse.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
        targetMouse.y = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
      },
      { passive: true }
    );
  }

  let isVisible = true;
  let rafId = 0;
  let targetScrollFactor = 0;
  let smoothScrollFactor = 0;

  window.addEventListener(
    'scroll',
    () => {
      const heroHeight = Math.max(480, window.innerHeight);
      targetScrollFactor = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !document.hidden && !reducedMotion && !rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    },
    { threshold: 0.02 }
  );
  observer.observe(canvas);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!document.hidden && isVisible && !reducedMotion && !rafId) {
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });

  if (reducedMotion) {
    renderer.render(scene, camera);
    return;
  }

  let last = performance.now();
  function tick(now) {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }
    if (lowPowerMode && now - last < 30) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    const dt = Math.min(0.04, Math.max(0.001, (now - last) / 1000));
    last = now;

    // Frame-rate independent exponential smoothing
    const mouseAlpha = 1 - Math.exp(-5.2 * dt);
    const scrollAlpha = 1 - Math.exp(-6.5 * dt);

    uniforms.uTime.value += dt;
    uniforms.uMouse.value.lerp(targetMouse, mouseAlpha);
    smoothScrollFactor += (targetScrollFactor - smoothScrollFactor) * scrollAlpha;
    uniforms.uScroll.value = smoothScrollFactor;

    camera.position.z = 5.7 - smoothScrollFactor * 1.45;
    camera.position.y = 2.3 - smoothScrollFactor * 0.4;
    camera.position.x = uniforms.uMouse.value.x * 0.16;
    camera.lookAt(0, -0.35 - smoothScrollFactor * 0.24, 0);

    sparks.rotation.y += dt * 0.03;
    sparks.position.y = Math.sin(uniforms.uTime.value * 0.42) * 0.075;

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);
}

/* ==========================================================================
   2. Eased Scroll-Turning Minimal Precision Gear & Rotating Typography
   ========================================================================== */
function initScrollDial() {
  const dial = document.getElementById('scrollDial');
  const teethGroup = document.getElementById('gearTeeth');
  const textRing = document.getElementById('gearTextRing');
  if (!dial) return;

  // Build 32 crisp milled precision gear teeth along r = 182..196
  if (teethGroup) {
    const NS = 'http://www.w3.org/2000/svg';
    const teethCount = 32;
    let d = '';
    const rInner = 182;
    const rOuter = 195;
    for (let i = 0; i < teethCount; i++) {
      const a0 = (i / teethCount) * Math.PI * 2;
      const step = (Math.PI * 2) / teethCount;
      const p1 = a0 + step * 0.16;
      const p2 = a0 + step * 0.28;
      const p3 = a0 + step * 0.6;
      const p4 = a0 + step * 0.72;
      const pt = (r, a) => `${(200 + r * Math.cos(a)).toFixed(2)},${(200 + r * Math.sin(a)).toFixed(2)}`;
      d += (i === 0 ? `M ${pt(rInner, p1)} ` : `L ${pt(rInner, p1)} `);
      d += `L ${pt(rOuter, p2)} L ${pt(rOuter, p3)} L ${pt(rInner, p4)} `;
    }
    d += 'Z';
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    teethGroup.appendChild(path);
  }

  const DEG_PER_PX = 0.058;
  const EASE = 0.08;
  let angle = window.scrollY * DEG_PER_PX;
  let running = false;

  function applyRotation(deg) {
    dial.style.transform = `rotate(${deg.toFixed(2)}deg)`;
    if (textRing) {
      textRing.style.transform = `rotate(${(-deg * 0.45).toFixed(2)}deg)`;
    }
  }

  function turn() {
    const target = window.scrollY * DEG_PER_PX;
    angle += (target - angle) * EASE;
    applyRotation(angle);

    const delta = Math.abs(target - angle);
    dial.classList.toggle('is-turning', delta > 0.4);
    running = delta > 0.04;
    if (running) {
      requestAnimationFrame(turn);
    } else {
      dial.classList.remove('is-turning');
    }
  }

  if (!reducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        if (!running) {
          running = true;
          requestAnimationFrame(turn);
        }
      },
      { passive: true }
    );
    applyRotation(angle);
  }

  const covering = new Set();
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? covering.add(e.target) : covering.delete(e.target)));
      dial.classList.toggle('is-hidden-dial', covering.size > 0);
    },
    { rootMargin: '-25% 0px -25% 0px' }
  );
  document.querySelectorAll('[data-hide-dial]').forEach((el) => watcher.observe(el));
}

/* ==========================================================================
   3. Word-by-Word Scroll Illumination & Blur-In Fallback (DESIGN.md §5.1 & §5.3)
   ========================================================================== */
function initWordLighting() {
  document.querySelectorAll('.light').forEach((p) => {
    if (reducedMotion) return;
    const words = p.textContent.trim().split(/\s+/);
    p.replaceChildren(
      ...words.flatMap((w) => {
        const s = document.createElement('span');
        s.textContent = w;
        return [s, ' '];
      })
    );
    const spans = p.querySelectorAll('span');
    let inView = true;
    let rafPending = false;

    const update = () => {
      rafPending = false;
      if (!inView) return;
      const top = p.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (window.innerHeight * 0.85 - top) / (window.innerHeight * 0.48)));
      const cutoff = t * spans.length;
      spans.forEach((s, i) => {
        const op = i < cutoff ? '1' : '0.22';
        if (s._op !== op) {
          s._op = op;
          s.style.opacity = op;
        }
      });
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(
        (entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (inView) update();
        },
        { rootMargin: '120px 0px' }
      ).observe(p);
    }

    window.addEventListener(
      'scroll',
      () => {
        if (inView && !rafPending) {
          rafPending = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  });
}

function initRevealObserver() {
  if (reducedMotion || CSS.supports('animation-timeline: view()')) return;

  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  els.forEach((el) => {
    el.classList.add('js-reveal');
    io.observe(el);
  });
}

/* ==========================================================================
   4. Top Scroll Progress Hairline, Parallax Backdrops & Kinetic Marquee
   ========================================================================== */
function initScrollChoreography() {
  const progressBar = document.getElementById('scrollProgress');
  const parallaxLayers = Array.from(document.querySelectorAll('[data-parallax]'));

  let needsFrame = false;

  function updateFrame() {
    needsFrame = false;
    const scrollY = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / docHeight));

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (reducedMotion) return;

    const vh = window.innerHeight || 800;
    parallaxLayers.forEach((layer) => {
      const speed = Number.parseFloat(layer.dataset.parallax || '0.1');
      const rect = (layer.parentElement || layer).getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const offset = (rect.top + rect.height * 0.5 - vh * 0.5) * speed;
      layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }

  function requestUpdate() {
    if (!needsFrame) {
      needsFrame = true;
      requestAnimationFrame(updateFrame);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateFrame();
}

/* ==========================================================================
   5. Bento Card 1 — 90° Geometric Paper-Peel Spring Engine (Brushed Bronze)
   ========================================================================== */
function initSystemsPeel() {
  const card = document.getElementById('backendsCard');
  const blueprint = document.getElementById('blueprintLayer');
  const aoSvg = document.getElementById('peelAoSvg');
  const flapSvg = document.getElementById('peelFlapSvg');
  const revealClipPoly = document.getElementById('revealClipPoly');
  const creaseAoPoly = document.getElementById('creaseAoPoly');
  const creaseAoGrad = document.getElementById('creaseAoGrad');
  const flapPoly = document.getElementById('flapPoly');
  const flapGrad = document.getElementById('flapGrad');
  const creaseHighlight = document.getElementById('creaseHighlight');

  if (!card || !blueprint || !aoSvg || !flapSvg) return;

  const state = {
    p: 0,
    v: 0,
    target: 0,
    pinned: false,
    w: 552,
    h: 556,
    rafId: null,
    lastTime: 0
  };

  const lerp = (a, b, t) => a + (b - a) * t;

  function measure() {
    const rect = card.getBoundingClientRect();
    state.w = rect.width || 552;
    state.h = rect.height || 556;
    aoSvg.setAttribute('viewBox', `0 0 ${state.w} ${state.h}`);
    flapSvg.setAttribute('viewBox', `0 0 ${state.w} ${state.h}`);
    render(state.p);
  }

  function render(p) {
    const W = state.w;
    const H = state.h;

    const dx = W * lerp(0.145, 0.56, p);
    const dy = H * lerp(0.165, 0.88, p);

    const Bx = W - dx;
    const By = H;
    const Rx = W;
    const Ry = H - dy;

    const denom = dx * dx + dy * dy;
    const uPrime = (2 * dx * dy * dy) / denom;
    const vPrime = (2 * dx * dx * dy) / denom;

    const Cx = W - uPrime;
    const Cy = H - vPrime;

    blueprint.style.clipPath = `polygon(${Bx.toFixed(2)}px ${By.toFixed(2)}px, ${Rx.toFixed(2)}px ${Ry.toFixed(2)}px, ${W.toFixed(2)}px ${H.toFixed(2)}px)`;

    const revealPts = `${Bx.toFixed(2)},${By.toFixed(2)} ${Rx.toFixed(2)},${Ry.toFixed(2)} ${W.toFixed(2)},${H.toFixed(2)}`;
    revealClipPoly.setAttribute('points', revealPts);
    creaseAoPoly.setAttribute('points', revealPts);

    const Mx = (Bx + Rx) * 0.5;
    const My = (By + Ry) * 0.5;
    const aoDepth = Math.min(dx, dy) * 0.42;
    const len = Math.hypot(W - Mx, H - My) || 1;
    const nx = (W - Mx) / len;
    const ny = (H - My) / len;

    creaseAoGrad.setAttribute('x1', Mx.toFixed(2));
    creaseAoGrad.setAttribute('y1', My.toFixed(2));
    creaseAoGrad.setAttribute('x2', (Mx + nx * aoDepth).toFixed(2));
    creaseAoGrad.setAttribute('y2', (My + ny * aoDepth).toFixed(2));

    flapPoly.setAttribute(
      'points',
      `${Bx.toFixed(2)},${By.toFixed(2)} ${Rx.toFixed(2)},${Ry.toFixed(2)} ${Cx.toFixed(2)},${Cy.toFixed(2)}`
    );

    flapGrad.setAttribute('x1', Mx.toFixed(2));
    flapGrad.setAttribute('y1', My.toFixed(2));
    flapGrad.setAttribute('x2', Cx.toFixed(2));
    flapGrad.setAttribute('y2', Cy.toFixed(2));

    creaseHighlight.setAttribute('x1', Bx.toFixed(2));
    creaseHighlight.setAttribute('y1', By.toFixed(2));
    creaseHighlight.setAttribute('x2', Rx.toFixed(2));
    creaseHighlight.setAttribute('y2', Ry.toFixed(2));
  }

  function tick(now) {
    if (!state.lastTime) state.lastTime = now;
    const dt = Math.min((now - state.lastTime) / 1000, 0.05);
    state.lastTime = now;

    const opening = state.target > state.p;
    const stiffness = opening ? 230 : 295;
    const damping = opening ? 27 : 31;

    const force = -stiffness * (state.p - state.target) - damping * state.v;
    state.v += force * dt;
    state.p += state.v * dt;

    if (state.p < 0) {
      state.p = 0;
      state.v = 0;
    }
    if (state.p > 1.005) state.p = 1.005;

    render(state.p);

    const settled = Math.abs(state.target - state.p) < 0.0008 && Math.abs(state.v) < 0.0008;
    if (settled) {
      state.p = state.target;
      state.v = 0;
      render(state.p);
      state.rafId = null;
      state.lastTime = 0;
    } else {
      state.rafId = requestAnimationFrame(tick);
    }
  }

  function setTarget(value) {
    state.target = value;
    card.classList.toggle('is-active', value > 0.5);
    if (reducedMotion) {
      state.p = value;
      state.v = 0;
      render(value);
      return;
    }
    if (!state.rafId) {
      state.lastTime = 0;
      state.rafId = requestAnimationFrame(tick);
    }
  }

  card.addEventListener('pointerenter', () => setTarget(1));
  card.addEventListener('pointerleave', () => {
    if (!state.pinned) setTarget(0);
  });
  card.addEventListener('focus', () => setTarget(1));
  card.addEventListener('blur', () => {
    state.pinned = false;
    setTarget(0);
  });
  card.addEventListener('click', () => {
    state.pinned = !state.pinned;
    setTarget(state.pinned ? 1 : 0);
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(measure).observe(card);
  }
  measure();
}

/* ==========================================================================
   6. Bento Card 3 — Tilted 3D Tile Matrix + Champagne Bronze Spotlight
   ========================================================================== */
function initMatrixSpotlight() {
  const card = document.getElementById('sandboxCard');
  const grid = document.getElementById('sandboxGrid');
  const spotlight = document.getElementById('sandboxSpotlight');
  if (!card || !grid || !spotlight) return;

  const COLS = 7;
  const ROWS = 6;
  const HERO_COL = 3;
  const HERO_ROW = 3;
  const tiles = [];

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tile = document.createElement('div');
      tile.className = 'sandbox-tile';
      if (r === HERO_ROW && c === HERO_COL) {
        tile.classList.add('is-hero');
        tile.innerHTML = `
          <div class="hero-frame">
            <span class="hero-bracket hb-tl"></span>
            <span class="hero-bracket hb-tr"></span>
            <span class="hero-bracket hb-bl"></span>
            <span class="hero-bracket hb-br"></span>
            <svg class="hero-glyph" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2.5 4.2L4.8 6L2.5 7.8" />
              <path d="M6.3 7.8H9.5" />
            </svg>
          </div>
        `;
      }
      grid.appendChild(tile);
      tiles.push(tile);
    }
  }

  if (!finePointer || reducedMotion || lowPowerMode) return;

  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    spotlight.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    spotlight.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);

    const radius = 175;
    for (const tile of tiles) {
      const tr = tile.getBoundingClientRect();
      const cx = tr.left + tr.width * 0.5;
      const cy = tr.top + tr.height * 0.5;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
      const glow = Math.max(0, 1 - dist / radius);
      tile.style.setProperty('--glow', (glow * glow).toFixed(3));
    }
  });

  card.addEventListener('pointerleave', () => {
    for (const tile of tiles) {
      tile.style.setProperty('--glow', '0');
    }
  });
}

/* ==========================================================================
   7. Hero Metric Count-Ups & Card Spotlights
   ========================================================================== */
function initMetricCounters() {
  const metrics = document.querySelectorAll('.metric-value[data-count]');
  if (!metrics.length || reducedMotion) return;

  metrics.forEach((el) => {
    const target = Number.parseInt(el.dataset.count || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 900;

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = `${prefix}${val}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  });
}

function initSpotlights() {
  if (!finePointer || reducedMotion || lowPowerMode) return;

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
    });
  });
}

/* ==========================================================================
   8. PM Case Study & Stage Video Modal
   ========================================================================== */
function initModal() {
  const modal = document.getElementById('caseModal');
  const modalBox = document.getElementById('modalBox');
  const kickerEl = document.getElementById('modalKicker');
  const titleEl = document.getElementById('modalTitle');
  const imgEl = document.getElementById('modalImage');
  const videoEl = document.getElementById('modalVideo');
  const thumbsEl = document.getElementById('modalThumbs');
  const prdGrid = document.getElementById('modalPrdGrid');
  const mProblem = document.getElementById('mProblem');
  const mBet = document.getElementById('mBet');
  const mArch = document.getElementById('mArch');
  const mOutcome = document.getElementById('mOutcome');
  const liveBtn = document.getElementById('mLiveBtn');
  const repoBtn = document.getElementById('mRepoBtn');
  const closeBtn = document.getElementById('modalCloseBtn');

  if (!modal || !modalBox) return;

  let lastTrigger = null;

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setBackgroundInert(true);
    closeBtn?.focus();
  }

  function closeModal() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setBackgroundInert(false);

    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
    }

    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  function openCase(index, trigger) {
    const data = CASES[index];
    if (!data) return;

    if (kickerEl) kickerEl.textContent = data.kicker;
    if (titleEl) titleEl.textContent = data.title;

    if (videoEl) {
      videoEl.pause();
      videoEl.classList.add('is-hidden');
      videoEl.removeAttribute('src');
    }

    if (imgEl && data.images[0]) {
      imgEl.classList.remove('is-hidden');
      imgEl.src = data.images[0].src;
      imgEl.alt = data.images[0].alt;
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = '';
      if (data.images.length > 1) {
        thumbsEl.classList.remove('is-hidden');
        data.images.forEach((item, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `modal-thumb${idx === 0 ? ' is-active' : ''}`;
          btn.setAttribute('aria-label', `View ${item.alt}`);

          const thumbImg = document.createElement('img');
          thumbImg.src = item.src;
          thumbImg.alt = '';
          btn.appendChild(thumbImg);

          btn.addEventListener('click', () => {
            if (imgEl) {
              imgEl.src = item.src;
              imgEl.alt = item.alt;
            }
            thumbsEl.querySelectorAll('.modal-thumb').forEach((node) => node.classList.remove('is-active'));
            btn.classList.add('is-active');
          });
          thumbsEl.appendChild(btn);
        });
      } else {
        thumbsEl.classList.add('is-hidden');
      }
    }

    if (prdGrid) prdGrid.classList.remove('is-hidden');
    if (mProblem) mProblem.textContent = data.problem;
    if (mBet) mBet.textContent = data.bet;
    if (mArch) mArch.textContent = data.arch;
    if (mOutcome) mOutcome.textContent = data.outcome;

    if (liveBtn) {
      if (data.live) {
        liveBtn.href = data.live;
        liveBtn.classList.remove('is-hidden');
      } else {
        liveBtn.classList.add('is-hidden');
      }
    }

    if (repoBtn) {
      if (data.repo) {
        repoBtn.href = data.repo;
        repoBtn.textContent = 'View GitHub Repo ↗';
        repoBtn.classList.remove('is-hidden');
      } else {
        repoBtn.classList.add('is-hidden');
      }
    }

    openModal(trigger);
    announce(`Opened case study for ${data.title}.`);
  }

  function openVideo(trigger) {
    if (kickerEl) kickerEl.textContent = 'RECOGNITION // HACKATHON STAGE PROOF';
    if (titleEl) titleEl.textContent = 'On-Stage Recognition & Trophy Reception';

    if (imgEl) imgEl.classList.add('is-hidden');
    if (thumbsEl) {
      thumbsEl.innerHTML = '';
      thumbsEl.classList.add('is-hidden');
    }
    if (prdGrid) prdGrid.classList.add('is-hidden');
    if (liveBtn) liveBtn.classList.add('is-hidden');
    if (repoBtn) {
      repoBtn.href = LINKEDIN_URL;
      repoBtn.textContent = 'View Recognition on LinkedIn ↗';
      repoBtn.classList.remove('is-hidden');
    }

    if (videoEl) {
      videoEl.classList.remove('is-hidden');
      videoEl.src = 'hackathon_ceremony.mp4';
      videoEl.play().catch(() => { });
    }

    openModal(trigger);
    announce('Opened hackathon stage ceremony video.');
  }

  document.querySelectorAll('button[data-case]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number.parseInt(btn.dataset.case || '', 10);
      if (!Number.isNaN(idx)) openCase(idx, btn);
    });
  });

  const ceremonyBtn = document.getElementById('watchCeremonyBtn');
  ceremonyBtn?.addEventListener('click', () => openVideo(ceremonyBtn));

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = getFocusable(modalBox);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   10. Mobile Drawer, Sticky Header State, Jaipur IST Clock & Copy Button
   ========================================================================== */
function initDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('mobileBackdrop');
  const closeBtn = document.getElementById('mobileCloseBtn');
  if (!menuBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.inert = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setBackgroundInert(true);
    closeBtn?.focus();
  }

  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setBackgroundInert(false);
    menuBtn.focus();
  }

  menuBtn.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      e.preventDefault();
      closeDrawer();
    }
  });
}

function initUtilities() {
  const header = document.getElementById('siteHeader');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  const clockEl = document.getElementById('jaipurClock');
  if (clockEl) {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        clockEl.textContent = `Jaipur · ${fmt} IST`;
      } catch {
        clockEl.textContent = 'Jaipur · IST';
      }
    };
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  if (copyBtn && copyText) {
    let timer = 0;
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = EMAIL;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      copyText.textContent = `Copied ${EMAIL} ✓`;
      announce(`Copied ${EMAIL} to clipboard.`);
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyText.textContent = `Copy ${EMAIL}`;
      }, 2400);
    });
  }
}

/* ==========================================================================
   11. Mid-Section Interactive WebGL Eclipse Triangle (Espresso + Bronze)
   ========================================================================== */
function initEclipseTriangle() {
  const canvas = document.getElementById('eclipseCanvas');
  if (!canvas) return;

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false
  });
  if (!gl) return;

  const TRI_H = 0.336;
  const TRI_HALF_W = TRI_H / Math.sqrt(3);
  const V_T = [0.0, TRI_H * 0.5];
  const V_BL = [-TRI_HALF_W, -TRI_H * 0.5];
  const V_BR = [TRI_HALF_W, -TRI_H * 0.5];

  const VERT_SRC = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;

    uniform vec2  u_res;
    uniform float u_hover;
    uniform vec2  u_lightPos;
    uniform float u_lightPower;
    uniform float u_time;

    const vec2 V_T  = vec2( 0.0,       0.168);
    const vec2 V_BL = vec2(-0.193990, -0.168);
    const vec2 V_BR = vec2( 0.193990, -0.168);
    const vec2 C    = vec2( 0.0,      -0.056);

    float sdTriangle(vec2 p, vec2 p0, vec2 p1, vec2 p2) {
      vec2 e0 = p1 - p0, e1 = p2 - p1, e2 = p0 - p2;
      vec2 v0 = p  - p0, v1 = p  - p1, v2 = p  - p2;

      vec2 pq0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0.0, 1.0);
      vec2 pq1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0.0, 1.0);
      vec2 pq2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0.0, 1.0);

      float s = sign(e0.x * e2.y - e0.y * e2.x);
      vec2 d = min(
        min(vec2(dot(pq0, pq0), s * (v0.x * e0.y - v0.y * e0.x)),
            vec2(dot(pq1, pq1), s * (v1.x * e1.y - v1.y * e1.x))),
            vec2(dot(pq2, pq2), s * (v2.x * e2.y - v2.y * e2.x))
      );
      return -sqrt(d.x) * sign(d.y);
    }

    float ign(vec2 fc) {
      vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
      return fract(m.z * fract(dot(fc, m.xy)));
    }

    // Infinitely smooth C-infinity cosine rainbow dispersion with rich dark jewel tones
    vec3 prismSpectrum(float phase) {
      vec3 base = vec3(0.42, 0.24, 0.44);
      vec3 amp  = vec3(0.42, 0.28, 0.44);
      return clamp(base + amp * cos(6.2831853 * (phase + vec3(0.00, 0.34, 0.68))), 0.0, 1.0);
    }

    void main() {
      float minDim = min(u_res.x, u_res.y);
      vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / minDim - vec2(0.0, 0.075);
      float px = 1.0 / minDim;

      vec3 charcoalBg = vec3(0.059, 0.063, 0.078);
      vec3 triCore = vec3(0.028, 0.030, 0.038);

      float dTri = sdTriangle(p, V_T, V_BL, V_BR);
      float outsideMask = smoothstep(-0.35 * px, 0.95 * px, dTri);
      if (outsideMask <= 0.0001) {
        gl_FragColor = vec4(triCore, 1.0);
        return;
      }

      float d = max(dTri, 0.0);

      // Silky dense-at-ends clockwise directional glow + soft dark umbra
      vec2 dp = p - u_lightPos;
      float dist2 = dot(dp, dp);
      float softDist = sqrt(dist2 + 0.014);

      vec2 dc = p - C;
      vec2 lc = u_lightPos - C;
      float lenC = sqrt(dot(dc, dc) + 0.0035);
      float lenL = sqrt(dot(lc, lc) + 1e-5);
      float align = dot(dc, lc) / (lenC * lenL);
      float sideWeight = pow(clamp(0.5 + 0.5 * align, 0.0, 1.0), 2.10);

      float rimBand = exp(-d * 30.0) * exp(-softDist * 5.2) * (0.12 + 0.88 * sideWeight);
      float midBand = exp(-d * 8.5)  * exp(-softDist * 4.4) * sideWeight;
      float fogBand = exp(-softDist * 4.0) / (1.0 + 4.2 * dist2) * sideWeight;

      float directional = u_lightPower * (
        3.65 * rimBand +
        0.92 * midBand +
        0.44 * fogBand
      );

      float baseRim =
        0.210 * exp(-d * 52.0) +
        0.045 * exp(-d * 16.0);

      float hoverGlow = u_hover * (
        0.340 * exp(-d * 42.0) +
        0.135 * exp(-d * 13.0) +
        0.050 * exp(-d * 5.0)
      );

      float lum = directional + baseRim + hoverGlow;
      lum = lum / (1.0 + 0.54 * lum);
      lum = smoothstep(0.0, 1.0, pow(clamp(lum, 0.0, 1.0), 0.98));

      // Butter-smooth cosine dispersion glowing off dark charcoal ground (#0f1014)
      float angle = atan(dc.y, dc.x) / 6.2831853 + 0.5;
      float phase = angle + d * 0.55 - u_time * 0.052;
      vec3 darkRainbow = prismSpectrum(phase);
      vec3 brightRainbow = clamp(darkRainbow * 1.32 + vec3(0.10), 0.0, 1.0);

      float edgeHot = smoothstep(0.0, 1.0, exp(-d * 38.0)) * (0.24 + 0.76 * sideWeight);
      vec3 rayCol = mix(darkRainbow * 0.82, brightRainbow, edgeHot);

      vec3 outerCol = mix(charcoalBg, rayCol, lum);
      vec3 col = mix(triCore, outerCol, outsideMask);

      float n1 = ign(gl_FragCoord.xy);
      float n2 = ign(gl_FragCoord.xy + vec2(17.0, 31.0));
      float dither = (n1 + n2 - 1.0) * (0.60 / 255.0);
      col = clamp(col + dither * outsideMask, 0.0, 1.0);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    return s;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );
  const aPos = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_res');
  const uHover = gl.getUniformLocation(program, 'u_hover');
  const uLightPos = gl.getUniformLocation(program, 'u_lightPos');
  const uLightPower = gl.getUniformLocation(program, 'u_lightPower');
  const uTime = gl.getUniformLocation(program, 'u_time');

  function edgeSign(px, py, ax, ay, bx, by) {
    return (px - bx) * (ay - by) - (ax - bx) * (py - by);
  }

  function isInsideTriangle(px, py) {
    const d1 = edgeSign(px, py, V_T[0], V_T[1], V_BL[0], V_BL[1]);
    const d2 = edgeSign(px, py, V_BL[0], V_BL[1], V_BR[0], V_BR[1]);
    const d3 = edgeSign(px, py, V_BR[0], V_BR[1], V_T[0], V_T[1]);
    const hasNeg = d1 < 0 || d2 < 0 || d3 < 0;
    const hasPos = d1 > 0 || d2 > 0 || d3 > 0;
    return !(hasNeg && hasPos);
  }

  const section = document.getElementById('eclipse');
  const scopeBtn = document.getElementById('eclipseScopeBtn');
  const nodes = Array.from(document.querySelectorAll('#eclipseOrbit .eclipse-node'));

  let pointerActive = false;
  const pointer = { x: 0, y: 0 };
  let hovering = false;
  let hoverVal = 0.0;
  let activeNodeAim = null;
  let isScoped = false;

  const lightPos = { x: -0.185, y: -0.145 };
  let lightPower = 1.12;

  function setScoped(next) {
    isScoped = next;
    section?.classList.toggle('is-scoped', isScoped);
    if (scopeBtn) {
      scopeBtn.setAttribute('aria-pressed', String(isScoped));
      scopeBtn.textContent = isScoped ? 'Collapse Scope ✕' : 'Emerge Projects ✦';
    }
    announce(isScoped ? 'Expanded 5 floating project thumbnails from the eclipse core.' : 'Collapsed thumbnails into the eclipse core.');
  }

  nodes.forEach((node) => {
    const activateNode = () => {
      const ax = Number.parseFloat(node.dataset.aimX || '');
      const ay = Number.parseFloat(node.dataset.aimY || '');
      if (!Number.isNaN(ax) && !Number.isNaN(ay)) {
        activeNodeAim = { x: ax, y: ay };
      }
    };
    const deactivateNode = () => {
      activeNodeAim = null;
    };
    node.addEventListener('pointerenter', activateNode);
    node.addEventListener('pointerleave', deactivateNode);
    node.addEventListener('focus', activateNode);
    node.addEventListener('blur', deactivateNode);
  });

  scopeBtn?.addEventListener('click', () => setScoped(!isScoped));

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const minDim = Math.min(rect.width, rect.height);
    pointerActive = true;
    pointer.x = (clientX - rect.left - rect.width * 0.5) / minDim;
    pointer.y = -(clientY - rect.top - rect.height * 0.5) / minDim - 0.065;
    pointer.y = -(clientY - rect.top - rect.height * 0.5) / minDim - 0.075;

    const inside = isInsideTriangle(pointer.x, pointer.y);
    if (inside !== hovering) {
      hovering = inside;
      section?.classList.toggle('is-triangle-hot', inside);
      canvas.style.cursor = inside ? 'pointer' : 'default';
    }
  }

  canvas.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  canvas.addEventListener('pointerdown', (e) => {
    updatePointer(e.clientX, e.clientY);
    if (isInsideTriangle(pointer.x, pointer.y)) {
      setScoped(!isScoped);
    }
  });
  canvas.addEventListener('pointerleave', () => {
    pointerActive = false;
    hovering = false;
    section?.classList.remove('is-triangle-hot');
    canvas.style.cursor = 'default';
  });
  window.addEventListener('blur', () => {
    pointerActive = false;
    hovering = false;
    section?.classList.remove('is-triangle-hot');
    canvas.style.cursor = 'default';
  });

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, lowPowerMode ? 1 : 1.5);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener('resize', resize, { passive: true });
  }
  resize();

  let isVisible = true;
  let hasAutoScoped = false;
  let rafId = 0;
  let last = performance.now();

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isVisible = entry?.isIntersecting ?? true;
      if (isVisible && !document.hidden && !rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
      if (!hasAutoScoped && entry && entry.intersectionRatio >= 0.35) {
        hasAutoScoped = true;
        window.setTimeout(() => {
          if (!isScoped) setScoped(true);
        }, reducedMotion ? 0 : 220);
      }
    },
    { threshold: [0.02, 0.35] }
  );
  io.observe(section || canvas);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!document.hidden && isVisible && !rafId) {
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });

  function tick(now) {
    if (!isVisible || document.hidden) {
      rafId = 0;
      return;
    }

    if (lowPowerMode && now - last < 30) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now * 0.001;

    const activeHover = hovering || Boolean(activeNodeAim);
    const targetHover = activeHover ? 1.0 : 0.0;
    const hoverTau = activeHover ? 0.16 : 0.18;
    hoverVal += (targetHover - hoverVal) * (1.0 - Math.exp(-dt / hoverTau));

    const mScale = reducedMotion ? 0.0 : 1.0;
    // Continuous lively clockwise orbit around triangle center C(0, -0.056)
    const orbitAngle = -t * 0.56 * mScale - 2.4;
    let targetX = 0.215 * Math.cos(orbitAngle);
    let targetY = -0.056 + 0.205 * Math.sin(orbitAngle);
    let targetPower = 1.15 + 0.05 * Math.sin(t * 0.45) * mScale;

    if (activeNodeAim) {
      targetX = activeNodeAim.x;
      targetY = activeNodeAim.y;
      targetPower = 1.28;
    } else if (pointerActive && !reducedMotion) {
      const mx = Math.max(-0.6, Math.min(0.6, pointer.x));
      const my = Math.max(-0.5, Math.min(0.5, pointer.y));
      targetX += mx * 0.038;
      targetY += my * 0.038;
    }

    const ease = 1.0 - Math.exp(-dt * 3.2);
    lightPos.x += (targetX - lightPos.x) * ease;
    lightPos.y += (targetY - lightPos.y) * ease;
    lightPower += (targetPower - lightPower) * ease;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uHover, hoverVal);
    gl.uniform2f(uLightPos, lightPos.x, lightPos.y);
    gl.uniform1f(uLightPower, lightPower);
    gl.uniform1f(uTime, reducedMotion ? 0.0 : t);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);
}

function initHeroWordRotator() {
  const rotator = document.getElementById('heroRotator');
  if (!rotator || reducedMotion) return;

  const WORDS = ['products', 'software', 'frontend', 'UI', 'UX', 'design'];
  let index = 0;
  let timerId = 0;
  let inView = true;

  const measureCurrentWidth = () => {
    const active = rotator.querySelector('.rotator-word.is-active');
    if (active) {
      rotator.style.width = `${Math.ceil(active.getBoundingClientRect().width)}px`;
    }
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(measureCurrentWidth);
  } else {
    measureCurrentWidth();
  }

  window.addEventListener(
    'resize',
    () => {
      rotator.style.width = 'auto';
      measureCurrentWidth();
    },
    { passive: true }
  );

  function cycleNext() {
    if (!inView || document.hidden) return;

    rotator.querySelectorAll('.rotator-word.is-exiting').forEach((stale) => stale.remove());

    const prev = rotator.querySelector('.rotator-word.is-active');
    if (prev) {
      rotator.style.width = `${Math.ceil(prev.getBoundingClientRect().width)}px`;
      prev.classList.remove('is-active');
      prev.classList.add('is-exiting');
      window.setTimeout(() => {
        if (prev.parentNode === rotator && prev.classList.contains('is-exiting')) {
          prev.remove();
        }
      }, 560);
    }

    index = (index + 1) % WORDS.length;
    const next = document.createElement('em');
    next.className = 'rotator-word';
    next.textContent = WORDS[index];
    rotator.appendChild(next);

    const nextWidth = Math.ceil(next.getBoundingClientRect().width);
    void rotator.offsetWidth;

    rotator.style.width = `${nextWidth}px`;
    next.classList.add('is-active');
  }

  const startLoop = () => {
    if (!timerId) {
      timerId = window.setInterval(cycleNext, 2500);
    }
  };

  const stopLoop = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = 0;
    }
  };

  const heroEl = document.getElementById('top');
  if (heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !document.hidden) startLoop();
        else stopLoop();
      },
      { threshold: 0.1 }
    ).observe(heroEl);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else if (inView) startLoop();
  });

  startLoop();
}

initHeroWave();
initHeroWordRotator();
initEclipseTriangle();
initScrollDial();
initWordLighting();
initRevealObserver();
initScrollChoreography();
initSystemsPeel();
initMatrixSpotlight();
initMetricCounters();
initSpotlights();
initModal();
initDrawer();
initUtilities();

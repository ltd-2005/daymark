/**
 * Home hero: a small three.js scene of four pendant bulbs plus a cursor lamp.
 *
 * - The hero starts dim. One fullscreen shader draws the darkness, with a soft pool of light cut
 *   out for the cursor lamp and one for each lit bulb, so the headline and the room photo (plain
 *   HTML underneath) are revealed wherever the light points.
 * - Each bulb is a pendulum. The cursor pushes it away and it settles back with a soft swing.
 * - Scrolling lights the bulbs one by one, warms the color and finally lifts the darkness.
 * - Cheap by design: four bulbs, no real-time shadows, no lights besides one directional,
 *   pixel ratio capped, rendering paused while the hero is off screen or the tab is hidden.
 *
 * Loaded with a dynamic import after the page has painted (see heroLamp() in main.ts).
 */
import {
  AdditiveBlending, AmbientLight, CanvasTexture, CatmullRomCurve3, Color, CustomBlending, CylinderGeometry,
  DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, NormalBlending, OneFactor,
  OneMinusSrcAlphaFactor, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, SphereGeometry, Sprite,
  SpriteMaterial, TubeGeometry, Vector3, Vector4, WebGLRenderer,
} from 'three';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

/* Layout as fractions of the hero: x, cord length (of height), size, swing period in seconds, lit threshold */
const DESKTOP = [
  { x: 0.585, cord: 0.27, size: 1.0, period: 3.1, at: 0.08 },
  { x: 0.665, cord: 0.43, size: 0.8, period: 2.5, at: 0.28 },
  { x: 0.79, cord: 0.2, size: 1.15, period: 3.6, at: 0.48 },
  { x: 0.905, cord: 0.36, size: 0.9, period: 2.8, at: 0.68 },
];
/* On phones the bulbs hang from the top edge of the arched photo (x is a fraction of the arch width) */
const PHONE = [
  { x: 0.22, cord: 0.06, size: 0.8, period: 2.3, at: 0.08 },
  { x: 0.42, cord: 0.14, size: 1.0, period: 2.9, at: 0.28 },
  { x: 0.63, cord: 0.08, size: 0.85, period: 2.5, at: 0.48 },
  { x: 0.82, cord: 0.17, size: 1.0, period: 3.2, at: 0.68 },
];

const THEMES = {
  light: { dusk: '#101a17', dark: 0.9, warm: '#ffb866', glow: 0.17, rim: '#27322e', cord: '#141917', halo: NormalBlending },
  dark: { dusk: '#040605', dark: 0.9, warm: '#ff9a50', glow: 0.3, rim: '#d5dcd7', cord: '#a2aaa5', halo: AdditiveBlending },
};

const DARK_VERT = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DARK_FRAG = /* glsl */ `
  uniform vec2 uRes; uniform float uDpr; uniform float uDark; uniform float uNav;
  uniform vec3 uDusk; uniform vec3 uWarm; uniform float uGlow;
  uniform vec4 uL[5];
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){
    vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
    float seen = 0.0; float glow = 0.0;
    for (int i = 0; i < 5; i++) {
      float d = length(p - uL[i].xy) / uL[i].z;
      float f = 1.0 - smoothstep(0.0, 1.0, d);
      f *= f;
      seen = 1.0 - (1.0 - seen) * (1.0 - clamp(f * uL[i].w, 0.0, 1.0));
      glow += f * uL[i].w;
    }
    float a = uDark * (1.0 - seen) * smoothstep(uNav - 10.0, uNav + 50.0, p.y);
    vec3 rgb = uDusk * a + uWarm * clamp(glow, 0.0, 1.0) * uGlow * uDark;
    rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * a;
    gl_FragColor = vec4(rgb, a);
  }`;

const GLASS_VERT = /* glsl */ `
  varying vec3 vN;
  void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GLASS_FRAG = /* glsl */ `
  varying vec3 vN; uniform float uLit; uniform vec3 uRim; uniform vec3 uWarm;
  void main(){
    vec3 n = normalize(vN);
    float fres = pow(1.0 - abs(n.z), 2.2);
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0), 36.0);
    vec3 inner = uWarm * uLit * (0.25 + 0.75 * n.z * n.z);
    vec3 col = uRim * fres * 0.9 + inner + vec3(spec);
    float a = clamp(fres * 0.6 + 0.07 + uLit * 0.3 * n.z * n.z + spec * 0.8, 0.0, 0.92);
    gl_FragColor = vec4(col, a);
  }`;

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

interface Bulb {
  cfg: (typeof DESKTOP)[number];
  group: Group;
  ax: number; ay: number; len: number; r: number; k: number;
  th: number; w: number; lit: number; phase: number;
  glass: ShaderMaterial; fil: MeshBasicMaterial; halo: SpriteMaterial; haloSprite: Sprite;
  cx: number; cy: number;
}

export function startHeroScene(hero: HTMLElement, canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1, 0, -1, -500, 500);
  camera.position.z = 100;
  scene.add(new AmbientLight(0xffffff, 1.5));
  const sun = new DirectionalLight(0xfff1dc, 2.4);
  sun.position.set(-0.5, 0.8, 1);
  scene.add(sun);

  const root = document.documentElement;
  const dusk = new Color(), warm = new Color(), rim = new Color(), cord = new Color();
  const darkMat = new ShaderMaterial({
    vertexShader: DARK_VERT, fragmentShader: DARK_FRAG, transparent: true, depthTest: false, depthWrite: false,
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
    uniforms: {
      uRes: { value: [1, 1] }, uDpr: { value: 1 }, uDark: { value: 0.9 }, uNav: { value: 76 },
      uDusk: { value: dusk }, uWarm: { value: warm }, uGlow: { value: 0.2 },
      uL: { value: Array.from({ length: 5 }, () => new Vector4(0, 0, 1, 0)) },
    },
  });
  const veil = new Mesh(new PlaneGeometry(2, 2), darkMat);
  veil.frustumCulled = false;
  veil.renderOrder = 1;
  scene.add(veil);

  const haloTex = glowTexture();
  const cordMat = new MeshBasicMaterial();
  const brass = new MeshLambertMaterial({ color: 0x8a6b3f });
  const sockGeo = new CylinderGeometry(1, 1, 1, 14);
  const glassGeo = new SphereGeometry(1, 32, 20);
  let glowKey: 'light' | 'dark' = 'light';

  let bulbs: Bulb[] = [];
  let W = 1, H = 1, navH = 76, phone = false;

  const theme = () => {
    glowKey = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const t = THEMES[glowKey];
    dusk.set(t.dusk); warm.set(t.warm); rim.set(t.rim); cord.set(t.cord);
    cordMat.color.copy(cord);
    bulbs.forEach((b) => { b.halo.blending = t.halo; b.halo.needsUpdate = true; });
  };

  const build = () => {
    bulbs.forEach((b) => { scene.remove(b.group); b.group.traverse((o: any) => { if (o.geometry && o.geometry !== sockGeo && o.geometry !== glassGeo) o.geometry.dispose(); }); b.glass.dispose(); b.fil.dispose(); b.halo.dispose(); });
    const cfgs = phone ? PHONE : DESKTOP;
    const unit = clamp(W * (phone ? 0.05 : 0.03), 20, 40);
    // Phone: anchor each cord on the arch's curved top edge (an ellipse, 50vw by 40vw radii)
    const stage = hero.querySelector('[data-hero-stage]') as HTMLElement | null;
    const hr = hero.getBoundingClientRect(), sr = stage?.getBoundingClientRect();
    bulbs = cfgs.map((cfg, i) => {
      const r = unit * cfg.size;
      const cordLen = H * cfg.cord;
      const sockH = r * 0.9;
      const group = new Group();
      const cordMesh = new Mesh(new PlaneGeometry(1.6, cordLen), cordMat);
      cordMesh.position.y = -cordLen / 2;
      const sock = new Mesh(sockGeo, brass);
      sock.scale.set(r * 0.36, sockH, r * 0.36);
      sock.position.y = -(cordLen + sockH / 2);
      const glass = new ShaderMaterial({
        vertexShader: GLASS_VERT, fragmentShader: GLASS_FRAG, transparent: true, depthWrite: false,
        uniforms: { uLit: { value: 0 }, uRim: { value: rim }, uWarm: { value: warm } },
      });
      const bulb = new Mesh(glassGeo, glass);
      bulb.scale.set(r, r * 1.16, r);
      bulb.position.y = -(cordLen + sockH + r * 1.0);
      bulb.renderOrder = 0;
      // Filament: a small zigzag coil, drawn after the veil so it always glows
      const pts: Vector3[] = [];
      for (let s = 0; s <= 24; s++) { const t = s / 24; pts.push(new Vector3((t - 0.5) * r * 0.8, Math.sin(t * Math.PI * 7) * r * 0.1, 0)); }
      const fil = new MeshBasicMaterial({ color: 0xffb060, transparent: true, depthTest: false });
      const coil = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 48, Math.max(0.9, r * 0.035), 5), fil);
      coil.position.y = bulb.position.y + r * 0.1;
      coil.renderOrder = 2;
      const halo = new SpriteMaterial({ map: haloTex, transparent: true, depthTest: false, depthWrite: false, color: 0xffa860 });
      const haloSprite = new Sprite(halo);
      haloSprite.scale.setScalar(r * 5.2);
      haloSprite.position.y = bulb.position.y;
      haloSprite.renderOrder = 2;
      group.add(cordMesh, sock, bulb, coil, haloSprite);
      let ax = W * cfg.x, ay = navH - 4;
      if (phone && sr) {
        ax = sr.left - hr.left + sr.width * cfg.x;
        const u = (cfg.x - 0.5) * 2;
        ay = sr.top - hr.top + sr.width * 0.8 * 0.5 * (1 - Math.sqrt(Math.max(0, 1 - u * u))) + 2;
      }
      group.position.set(ax, -ay, 0);
      scene.add(group);
      const len = cordLen + sockH + r;
      const old = bulbs[i];
      return {
        cfg, group, ax, ay, len, r, k: Math.pow((Math.PI * 2) / cfg.period, 2), th: old?.th ?? 0, w: old?.w ?? 0,
        lit: old?.lit ?? 0, phase: i * 1.9, glass, fil, halo, haloSprite, cx: ax, cy: len,
      } as Bulb;
    });
    theme();
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width)); H = Math.max(1, Math.round(innerHeight));
    phone = W < 900;
    navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 76;
    const dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2);
    // Canvas is the hero's size, but bulbs and light are laid out against the viewport height
    const ch = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, ch, false);
    camera.right = W; camera.bottom = -ch; camera.top = 0; camera.left = 0;
    camera.updateProjectionMatrix();
    darkMat.uniforms.uRes.value = [W * dpr, ch * dpr];
    darkMat.uniforms.uDpr.value = dpr;
    darkMat.uniforms.uNav.value = navH;
    build();
  };

  /* ---------- Input: pointer, touch, tilt, keyboard focus, idle drift ---------- */
  let px = 0.3, py = 0.5, pvx = 0, pvy = 0, lastX = -1, lastY = -1, lastInput = -1e9, hasPointer = false;
  const toLocal = (cx: number, cy: number) => { const r = canvas.getBoundingClientRect(); return [cx - r.left, cy - r.top] as const; };
  const point = (cx: number, cy: number) => {
    const [x, y] = toLocal(cx, cy);
    if (lastX >= 0) { pvx = x - lastX; pvy = y - lastY; }
    lastX = x; lastY = y; px = x; py = y; hasPointer = true; lastInput = performance.now();
  };
  const onMove = (e: PointerEvent) => { if (e.pointerType === 'touch' || e.pointerType === 'pen' || e.pointerType === 'mouse') point(e.clientX, e.clientY); };
  const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) point(t.clientX, t.clientY); };
  const onLeave = () => { lastX = -1; lastInput = performance.now() - 1500; };
  let tilt = 0, lastGamma = 0;
  const onTilt = (e: DeviceOrientationEvent) => {
    if (e.gamma == null) return;
    const d = e.gamma - lastGamma; lastGamma = e.gamma;
    tilt = clamp(tilt + d * 0.012, -1.2, 1.2);
  };
  const onFocus = (e: FocusEvent) => {
    const el = e.target as HTMLElement | null;
    if (!el || !hero.contains(el)) return;
    const r = el.getBoundingClientRect();
    const [x, y] = toLocal(r.left + r.width / 2, r.top + r.height / 2);
    px = x; py = y; lastX = -1; hasPointer = true; lastInput = performance.now();
  };
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('touchmove', onTouch, { passive: true });
  addEventListener('touchstart', onTouch, { passive: true });
  document.addEventListener('pointerleave', onLeave);
  addEventListener('deviceorientation', onTilt, { passive: true });
  hero.addEventListener('focusin', onFocus);

  /* ---------- Loop ---------- */
  let lampX = W * 0.28, lampY = H * 0.5, ps = 0, last = performance.now(), running = false, raf = 0, visible = true;
  const start = performance.now();

  const frame = (now: number) => {
    raf = 0;
    if (!running) return;
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    const t = (now - start) / 1000;

    // Scroll is the dimmer
    // Desktop: the pinned hero scrolls 1.1 screens. Phone: the tall hero is fully lit by the time its bottom edge is on screen
    const span = phone ? Math.max(200, hero.offsetHeight - innerHeight * 0.8) : innerHeight * 1.1;
    const target = clamp(scrollY / span);
    ps += (target - ps) * Math.min(1, dt * 5);

    // Lamp target: the pointer, or a slow drift across the headline and room when nobody is steering
    const idle = now - lastInput > 2600;
    const driftX = W * (phone ? 0.5 + 0.3 * Math.sin(t * 0.5) : 0.34 + 0.26 * Math.sin(t * 0.33)) + tilt * W * 0.2;
    const driftY = H * (0.46 + 0.2 * Math.sin(t * 0.47 + 1));
    const tx = idle ? driftX : px, ty = idle ? driftY : py;
    const ease = 1 - Math.pow(idle ? 0.12 : 0.0009, dt);
    lampX += (tx - lampX) * ease; lampY += (ty - lampY) * ease;
    tilt *= 0.97;

    // Pendulums: gravity, damping, a push away from the cursor, a little ambient breeze
    const reachBase = (phone ? 120 : 170);
    const mx = idle ? driftX : px, my = idle ? driftY : py;
    const ux = hasPointer && !idle ? 1 : 0.4;
    const fast = Math.min(40, Math.abs(pvx) + Math.abs(pvy));
    bulbs.forEach((b, i) => {
      const steps = 2, h = dt / steps;
      for (let s = 0; s < steps; s++) {
        b.cx = b.ax + b.len * Math.sin(b.th);
        b.cy = b.ay + b.len * Math.cos(b.th);
        const dx = b.cx - mx, dy = b.cy - my;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = reachBase + b.r * 2.4;
        const f = dist < reach ? Math.pow(1 - dist / reach, 2) : 0;
        let acc = -b.k * Math.sin(b.th) - 0.55 * b.w;
        acc += (dx / dist) * f * (7 + fast * 0.25) * ux * (idle ? 0.0 : 1);
        acc += tilt * 3.5 * Math.cos(t + i);
        acc += Math.sin(t * 0.7 + b.phase) * 0.18 * Math.cos(t * 0.31 + i);
        b.w += acc * h;
        b.th = clamp(b.th + b.w * h, -0.75, 0.75);
      }
      b.group.rotation.z = b.th;
      // Light: scroll lights bulbs in order; the lamp coaxes a bulb up when it passes close
      const near = clamp(1 - Math.hypot(b.cx - lampX, b.cy - lampY) / (b.r * 7));
      const want = Math.max(0.1 + 0.9 * smooth(b.cfg.at, b.cfg.at + 0.14, ps), near * 0.55);
      b.lit += (want - b.lit) * Math.min(1, dt * 4);
    });
    pvx *= 0.8; pvy *= 0.8;

    // Feed the veil
    const th = THEMES[glowKey];
    const L = darkMat.uniforms.uL.value as Vector4[];
    const lampR = clamp(Math.min(W, H) * (phone ? 0.5 : 0.36), 150, 420) * (1 + 0.55 * ps);
    L[0].set(lampX, lampY, lampR, 1);
    bulbs.forEach((b, i) => { L[i + 1].set(b.cx, b.cy + b.r * 0.2, (phone ? 190 : 270) * (0.5 + 0.7 * b.lit) * (0.8 + 0.5 * ps), b.lit * 0.95); });
    darkMat.uniforms.uDark.value = th.dark * (1 - smooth(0.72, 0.98, ps));
    darkMat.uniforms.uGlow.value = th.glow * (0.7 + 0.7 * ps);

    // Bulb materials: warmer and brighter as the scene lights up
    const ember = new Color('#ff8f3a'), bright = new Color('#ffe2a8');
    bulbs.forEach((b) => {
      b.glass.uniforms.uLit.value = b.lit;
      b.fil.color.copy(ember).lerp(bright, clamp(b.lit * 0.7 + ps * 0.4));
      b.fil.opacity = 0.35 + 0.65 * b.lit;
      b.halo.color.copy(ember).lerp(bright, clamp(ps));
      b.halo.opacity = clamp(b.lit * (glowKey === 'dark' ? 0.9 : 0.45));
    });

    renderer.render(scene, camera);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    else running = false;
  };
  const kick = () => { if (running || !visible || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }, { threshold: 0 });
  io.observe(hero);
  document.addEventListener('visibilitychange', kick);
  new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  let rt = 0;
  new ResizeObserver(() => { clearTimeout(rt); rt = window.setTimeout(resize, 120); }).observe(hero);

  resize();
  lampX = W * 0.28; lampY = H * 0.5;
  kick();
  // Fade the scene in once the first frame is drawn
  requestAnimationFrame(() => requestAnimationFrame(() => canvas.classList.add('is-on')));
  hero.classList.add('hero--gl');
  return () => { cancelAnimationFrame(raf); running = false; renderer.dispose(); io.disconnect(); };
}

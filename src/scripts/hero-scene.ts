/**
 * Home hero: one glass bulb falls into a dark hero and lights it up.
 *
 * Timeline (seconds from the drop, which is exactly 2 s after the page has finished loading):
 *   0.00  the bulb falls in from above the view and lands on top of the "m" of "Rooms"
 *   0.70  first impact, a soft clang. Two smaller bounces follow (0.96 s, 1.10 s), then a tiny tap
 *   1.2   it rocks upright and settles
 *   2.0   the filament ignites (a few stutters), and light spreads out from the bulb
 *   ~4.5  the veil is gone: the hero is at full brightness
 * Hovering the bulb makes the tungsten filament burn brighter with a flicker.
 *
 * The motion is baked, not simulated: bake() writes the whole drop (height, tilt, squash) into
 * small lookup tables once, and every frame only reads them by elapsed time. It therefore looks
 * identical every time and costs almost nothing. Rendering is one fullscreen veil shader plus a
 * handful of meshes, with the pixel ratio capped and the loop paused when the hero is off screen.
 *
 * Loaded with a dynamic import by heroLamp() in main.ts, never before the page is visible.
 */
import {
  AdditiveBlending, AmbientLight, CanvasTexture, CatmullRomCurve3, Color, CustomBlending, CylinderGeometry,
  DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, NormalBlending, OneFactor,
  OneMinusSrcAlphaFactor, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, SphereGeometry, Sprite,
  SpriteMaterial, TubeGeometry, Vector3, Vector4, WebGLRenderer,
} from 'three';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- Baked timeline ---------- */
const DROP_DELAY = 2000; // ms after the page finished loading
const FPS = 120;
const IMPACT = [0.7, 0.96, 1.1, 1.18]; // seconds: first landing and the bounces after it
const PEAK = [0.9, 0.28, 0.08]; // bounce heights, in bulb radii
const SQUASH = [0.12, 0.06, 0.025, 0.01];
const SETTLE = 1.75; // upright and still
const IGNITE = 2.0; // the filament starts to catch
const SPREAD = 2.4; // seconds for the light to reach the far corner
const BAKE_END = 2.4;
/* Filament ignition: [seconds after IGNITE, brightness] */
const IGN: [number, number][] = [[0, 0], [0.05, 0.75], [0.11, 0.08], [0.19, 0.95], [0.26, 0.3], [0.33, 0.6], [0.4, 0.2], [0.5, 1]];

const baked = (() => {
  const n = Math.round(BAKE_END * FPS) + 1;
  const fall = new Float32Array(n), hop = new Float32Array(n), tilt = new Float32Array(n), squash = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / FPS;
    if (t < IMPACT[0]) fall[i] = 1 - (t / IMPACT[0]) ** 2;
    else {
      let k = 0;
      while (k < 3 && t >= IMPACT[k + 1]) k++;
      if (k < 3) { const u = ((t - IMPACT[k]) / (IMPACT[k + 1] - IMPACT[k])) * 2 - 1; hop[i] = PEAK[k] * (1 - u * u); }
    }
    const tau = Math.max(0, t - IMPACT[0]);
    tilt[i] = t < IMPACT[0] ? 0.2 * (t / IMPACT[0]) : 0.2 * Math.exp(-2.6 * tau) * Math.cos(11 * tau);
    let s = 1;
    IMPACT.forEach((it, j) => { if (t >= it) s -= SQUASH[j] * Math.exp(-(t - it) / 0.06); });
    squash[i] = s;
  }
  return { fall, hop, tilt, squash, n };
})();
const at = (arr: Float32Array, t: number) => {
  const x = clamp(t * FPS, 0, baked.n - 1), i = Math.floor(x), j = Math.min(baked.n - 1, i + 1);
  return lerp(arr[i], arr[j], x - i);
};
const ignition = (t: number) => {
  if (t <= 0) return 0;
  for (let i = 1; i < IGN.length; i++) if (t <= IGN[i][0]) return lerp(IGN[i - 1][1], IGN[i][1], (t - IGN[i - 1][0]) / (IGN[i][0] - IGN[i - 1][0]));
  return 1;
};

const THEMES = {
  light: { dusk: '#101a17', dark: 0.93, warm: '#ffb866', glow: 0.17, rim: '#27322e', halo: NormalBlending },
  dark: { dusk: '#040605', dark: 0.94, warm: '#ff9a50', glow: 0.3, rim: '#d5dcd7', halo: AdditiveBlending },
};
const PALE_RIM = '#aeb8b3'; // glass edge while the hero is dark, so the falling bulb can be seen

const DARK_VERT = 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DARK_FRAG = /* glsl */ `
  uniform vec2 uRes; uniform float uDpr; uniform float uDark; uniform float uNav;
  uniform vec3 uDusk; uniform vec3 uWarm; uniform float uGlow; uniform vec4 uL;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){
    vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
    float d = length(p - uL.xy) / max(uL.z, 1.0);
    float f = 1.0 - smoothstep(0.0, 1.0, d);
    f *= f;
    float seen = clamp(f * uL.w, 0.0, 1.0);
    float a = uDark * (1.0 - seen) * smoothstep(uNav - 10.0, uNav + 50.0, p.y);
    vec3 rgb = uDusk * a + uWarm * seen * uGlow * uDark;
    rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0 * a;
    gl_FragColor = vec4(rgb, a);
  }`;

const GLASS_VERT = /* glsl */ `
  varying vec3 vN;
  void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GLASS_FRAG = /* glsl */ `
  varying vec3 vN; uniform float uLit; uniform vec3 uRim; uniform vec3 uWarm; uniform float uFade;
  void main(){
    vec3 n = normalize(vN);
    float fres = pow(1.0 - abs(n.z), 2.2);
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0), 36.0);
    vec3 inner = uWarm * uLit * (0.25 + 0.75 * n.z * n.z);
    vec3 col = uRim * fres * 0.9 + inner + vec3(spec);
    float a = clamp(fres * 0.6 + 0.07 + uLit * 0.3 * n.z * n.z + spec * 0.8, 0.0, 0.92);
    gl_FragColor = vec4(col, a * uFade);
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

/* A short, soft metallic clang made with Web Audio. Only plays if the browser already allows audio
   (the visitor has interacted with the site); otherwise it stays silent, and it never throws. */
function makeClang() {
  let ac: AudioContext | null = null;
  try {
    const ua = (navigator as any).userActivation;
    if (ua && !ua.hasBeenActive) return () => {};
    const Ctor = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctor) return () => {};
    ac = new Ctor();
    ac.resume?.().catch(() => {});
  } catch { return () => {}; }
  return (strength: number) => {
    try {
      if (!ac || ac.state !== 'running') return;
      const t = ac.currentTime;
      const out = ac.createGain();
      const soft = ac.createBiquadFilter();
      soft.type = 'lowpass'; soft.frequency.value = 3800;
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.16 * strength + 0.003, t + 0.004);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 0.18 + 0.5 * strength);
      out.connect(soft).connect(ac.destination);
      [[1, 1], [2.76, 0.55], [5.4, 0.3], [8.93, 0.14]].forEach(([m, a]) => {
        const o = ac!.createOscillator(), g = ac!.createGain();
        o.type = 'sine';
        o.frequency.value = 610 * m * (1 + (m % 1) * 0.01);
        g.gain.value = a;
        o.connect(g).connect(out);
        o.start(t); o.stop(t + 0.8);
      });
    } catch { /* silent */ }
  };
}

export function startHeroScene(hero: HTMLElement, canvas: HTMLCanvasElement, readyAt = performance.now()) {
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
  const dusk = new Color(), warm = new Color(), rim = new Color(), pale = new Color(PALE_RIM), rimNow = new Color();
  const darkMat = new ShaderMaterial({
    vertexShader: DARK_VERT, fragmentShader: DARK_FRAG, transparent: true, depthTest: false, depthWrite: false,
    blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor,
    uniforms: {
      uRes: { value: [1, 1] }, uDpr: { value: 1 }, uDark: { value: 0.93 }, uNav: { value: 76 },
      uDusk: { value: dusk }, uWarm: { value: warm }, uGlow: { value: 0.2 }, uL: { value: new Vector4(0, 0, 1, 0) },
    },
  });
  const veil = new Mesh(new PlaneGeometry(2, 2), darkMat);
  veil.frustumCulled = false;
  veil.renderOrder = 1;
  scene.add(veil);

  const haloTex = glowTexture();
  const brass = new MeshLambertMaterial({ color: 0x8a6b3f, transparent: true });
  const brassBase = new Color(0x8a6b3f);
  const sockGeo = new CylinderGeometry(1, 1, 1, 16);
  let glowKey: 'light' | 'dark' = 'light';

  /* One bulb: origin at its center, standing upright (screw base down) */
  let bulb: { group: Group; r: number; H: number; glass: ShaderMaterial; fil: MeshBasicMaterial; halo: SpriteMaterial; haloSprite: Sprite } | null = null;
  let W = 1, CH = 1, navH = 76;

  const theme = () => {
    glowKey = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const t = THEMES[glowKey];
    dusk.set(t.dusk); warm.set(t.warm); rim.set(t.rim);
    if (bulb) { bulb.halo.blending = t.halo; bulb.halo.needsUpdate = true; }
  };

  const title = hero.querySelector('[data-hero-title]') as HTMLElement | null;
  const content = hero.querySelector('[data-hero-content]') as HTMLElement | null;
  const fontPx = () => (title ? parseFloat(getComputedStyle(title).fontSize) || 120 : 120);

  const build = () => {
    if (bulb) {
      scene.remove(bulb.group);
      bulb.group.traverse((o: any) => { if (o.geometry && o.geometry !== sockGeo) o.geometry.dispose(); });
      bulb.glass.dispose(); bulb.fil.dispose(); bulb.halo.dispose();
    }
    const r = fontPx() * 0.38; // the bulb scales with the headline, so it fits "Rooms" at every width
    const sockH = r * 0.9, glassH = r * 1.16;
    const H = sockH + glassH * 2;
    const group = new Group();
    const y0 = -H / 2;
    const sock = new Mesh(sockGeo, brass);
    sock.scale.set(r * 0.36, sockH, r * 0.36);
    sock.position.y = y0 + sockH / 2;
    sock.renderOrder = 2;
    const ringA = new Mesh(sockGeo, brass), ringB = new Mesh(sockGeo, brass);
    ringA.scale.set(r * 0.4, sockH * 0.1, r * 0.4); ringA.position.y = y0 + sockH * 0.28;
    ringB.scale.set(r * 0.4, sockH * 0.1, r * 0.4); ringB.position.y = y0 + sockH * 0.6;
    ringA.renderOrder = ringB.renderOrder = 2;
    const glass = new ShaderMaterial({
      vertexShader: GLASS_VERT, fragmentShader: GLASS_FRAG, transparent: true, depthWrite: false,
      uniforms: { uLit: { value: 0 }, uRim: { value: rimNow }, uWarm: { value: warm }, uFade: { value: 1 } },
    });
    const glassMesh = new Mesh(new SphereGeometry(1, 32, 20), glass);
    glassMesh.scale.set(r, glassH, r);
    glassMesh.position.y = y0 + sockH + glassH * 0.92;
    glassMesh.renderOrder = 2;
    // Tungsten filament: a small zigzag coil on two thin supports
    const cy = glassMesh.position.y + r * 0.1;
    const pts: Vector3[] = [];
    for (let s = 0; s <= 24; s++) { const t = s / 24; pts.push(new Vector3((t - 0.5) * r * 0.8, Math.sin(t * Math.PI * 7) * r * 0.1, 0)); }
    const fil = new MeshBasicMaterial({ color: 0xff8f3a, transparent: true, depthTest: false });
    const coil = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), 48, Math.max(0.9, r * 0.035), 5), fil);
    coil.position.y = cy;
    coil.renderOrder = 4;
    const stem = new Mesh(new PlaneGeometry(Math.max(1.2, r * 0.04), cy - (y0 + sockH)), brass);
    stem.position.y = (cy + y0 + sockH) / 2;
    stem.renderOrder = 3;
    const halo = new SpriteMaterial({ map: haloTex, transparent: true, depthTest: false, depthWrite: false, color: 0xffa860 });
    const haloSprite = new Sprite(halo);
    haloSprite.scale.setScalar(r * 5.6);
    haloSprite.position.y = glassMesh.position.y;
    haloSprite.renderOrder = 4;
    group.add(sock, ringA, ringB, glassMesh, stem, coil, haloSprite);
    scene.add(group);
    bulb = { group, r, H, glass, fil, halo, haloSprite };
    theme();
  };

  const resize = () => {
    const rect = hero.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    CH = Math.max(1, Math.round(rect.height));
    const phone = W < 900;
    navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 76;
    const dpr = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, CH, false);
    camera.right = W; camera.bottom = -CH; camera.top = 0; camera.left = 0;
    camera.updateProjectionMatrix();
    darkMat.uniforms.uRes.value = [W * dpr, CH * dpr];
    darkMat.uniforms.uDpr.value = dpr;
    darkMat.uniforms.uNav.value = navH;
    build();
  };

  /* ---------- Where the bulb lands: the top of the "m" in "Rooms" (x-height), measured from the DOM ---------- */
  const measureCtx = document.createElement('canvas').getContext('2d')!;
  let mRange: Range | null = null;
  const findM = () => {
    if (!title) return null;
    if (mRange && title.contains(mRange.startContainer)) return mRange;
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const i = (n.textContent || '').indexOf('Rooms');
      if (i >= 0) { mRange = document.createRange(); mRange.setStart(n, i + 3); mRange.setEnd(n, i + 4); return mRange; }
    }
    return null;
  };
  const target = { x: W * 0.3, y: 260 };
  const measure = () => {
    const range = findM();
    if (!range || !title) return;
    const rc = range.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    if (!rc.width) return;
    const cs = getComputedStyle(title);
    measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = measureCtx.measureText('m');
    const fontAsc = m.fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.95;
    const inkAsc = m.actualBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.5;
    target.x = rc.left + rc.width / 2 - cr.left;
    target.y = rc.top + (fontAsc - inkAsc) - cr.top + parseFloat(cs.fontSize) * 0.035; // top edge of the letters
  };

  /* ---------- Input: hovering (or tapping) the bulb ---------- */
  let px = -1e4, py = -1e4, ptype = 'mouse', touchUntil = 0;
  const point = (cx: number, cy: number, type: string) => {
    const r = canvas.getBoundingClientRect();
    px = cx - r.left; py = cy - r.top; ptype = type;
    if (type === 'touch') touchUntil = performance.now() + 1600;
  };
  const onMove = (e: PointerEvent) => point(e.clientX, e.clientY, e.pointerType);
  const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) point(t.clientX, t.clientY, 'touch'); };
  const onLeave = () => { px = py = -1e4; };
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('touchstart', onTouch, { passive: true });
  document.addEventListener('pointerleave', onLeave);

  /* ---------- Loop ---------- */
  const clang = makeClang();
  let dropAt = Math.max(readyAt + DROP_DELAY, performance.now() + 700); // 700 ms lets the dark fade in first
  let impactsHeard = 0, hot = 0, flick = 1, nextFlick = 0, running = false, raf = 0, visible = true, done = false;
  const ember = new Color('#ff8f3a'), bright = new Color('#ffe2a8'), white = new Color('#fff6dc');

  const frame = (now: number) => {
    raf = 0;
    if (!running || !bulb) return;
    const b = bulb;
    const t = (now - dropAt) / 1000; // seconds since the drop (negative before it)
    const th = THEMES[glowKey];
    measure();

    // Position from the baked tables
    const D = target.y + b.H; // fall distance: from fully above the view down to the landing surface
    const tt = Math.max(0, t);
    const f = at(baked.fall, tt), hop = at(baked.hop, tt), tilt = at(baked.tilt, tt), sq = at(baked.squash, tt);
    const lean = Math.abs(Math.sin(tilt)) * b.r * 0.36; // a tilted base lifts one corner
    const lift = D * f + hop * b.r + lean;
    const bottom = target.y - lift; // base stays on the surface while squashing
    const cy = bottom - (b.H * sq) / 2;
    const cx = target.x + b.r * 0.6 * f;
    b.group.position.set(cx, -cy, 0);
    b.group.rotation.z = -tilt;
    b.group.scale.set(1 + (1 - sq) * 0.6, sq, 1);
    b.group.visible = t >= 0;

    // Sound: once per baked impact
    while (impactsHeard < IMPACT.length && t >= IMPACT[impactsHeard]) { clang([1, 0.5, 0.25, 0.12][impactsHeard]); impactsHeard++; }

    // The bulb stays on its word when the hero is scrolled, and fades with the headline
    const fade = content ? clamp(parseFloat(content.style.opacity || '1')) : 1;

    // Light: ignition, then a front spreads out from the bulb until the whole hero is bright
    const ti = t - IGNITE;
    const ign = ignition(ti);
    const spread = ti > 0.3 ? 1 - Math.pow(1 - clamp((ti - 0.3) / SPREAD), 3) : 0;
    const reach = Math.hypot(Math.max(cx, W - cx), Math.max(cy, CH - cy)) * 1.25;

    // Hover: the filament burns brighter and flickers (only once the bulb is lit)
    const dist = Math.hypot(px - cx, py - cy);
    const hovering = ign > 0.9 && dist < b.r * 1.5 && (ptype !== 'touch' || now < touchUntil);
    hot += ((hovering ? 1 : 0) - hot) * 0.18;
    if (now > nextFlick) {
      flick = Math.random() < 0.2 ? 0.3 + 0.25 * Math.random() : 0.82 + 0.18 * Math.random();
      nextFlick = now + 35 + Math.random() * 60;
    }
    const burn = 1 + hot * (0.9 * flick - 0.1); // 1 normally, up to about 1.8 when hovered
    const level = ign * (hovering || hot > 0.05 ? lerp(1, burn, hot) : 1);

    darkMat.uniforms.uL.value.set(cx, cy - b.r * 0.3, Math.max(1, reach * spread), ign);
    darkMat.uniforms.uDark.value = th.dark * (1 - smooth(0.78, 1, spread));
    darkMat.uniforms.uGlow.value = th.glow * (0.7 + 0.6 * spread);
    veil.visible = darkMat.uniforms.uDark.value > 0.003;

    rimNow.copy(pale).lerp(rim, smooth(0.1, 0.9, spread));
    b.glass.uniforms.uLit.value = ign * (0.7 + 0.5 * (level - ign * 1));
    b.glass.uniforms.uFade.value = fade;
    brass.color.copy(brassBase).multiplyScalar(0.55 + 0.45 * Math.max(ign, spread));
    brass.opacity = fade;
    b.fil.color.copy(ember).lerp(bright, clamp(ign * 0.8)).lerp(white, clamp((level - 1) * 1.1));
    b.fil.opacity = (0.28 + 0.72 * clamp(level)) * fade;
    b.halo.color.copy(ember).lerp(bright, clamp(spread)).lerp(white, clamp((level - 1) * 0.8));
    b.halo.opacity = clamp(level * (glowKey === 'dark' ? 0.9 : 0.5)) * fade * (t > 0 ? 1 : 0);
    b.haloSprite.scale.setScalar(b.r * (5.6 + 2.2 * Math.max(0, level - 1)));

    if (!done && t > SETTLE + 4) done = true;
    renderer.render(scene, camera);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
    else running = false;
  };
  const kick = () => { if (running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(frame); };

  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); }, { threshold: 0 });
  io.observe(hero);
  document.addEventListener('visibilitychange', kick);
  new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  let rt = 0;
  new ResizeObserver(() => { clearTimeout(rt); rt = window.setTimeout(resize, 120); }).observe(hero);

  resize();
  measure();
  kick();
  // Fade the dark in once the first frame is drawn
  requestAnimationFrame(() => requestAnimationFrame(() => canvas.classList.add('is-on')));
  hero.classList.add('hero--gl');
  return () => { cancelAnimationFrame(raf); running = false; renderer.dispose(); io.disconnect(); };
}

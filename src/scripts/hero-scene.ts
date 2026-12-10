/**
 * Home hero: one glass bulb on a thread drops into a dark hero and lights it up.
 *
 * Timeline (seconds from the moment the page finished loading and the loader has gone):
 *   0.15  the bulb drops in from above the view on its thread
 *   0.77  the thread goes taut, the bulb bobs on it and starts to swing
 *   1.00  the filament ignites (a few stutters) and light spreads out from the bulb
 *   ~3.5  the veil is gone: the hero is at full brightness; the swing dies down by about 6 s
 * It hangs just above the word "Rooms" (the "m" on desktop, the end of the "s" on phones).
 * Hovering the bulb makes the tungsten filament burn brighter with a flicker.
 *
 * The motion is baked, not simulated: the drop, the bob and the swing are written into small
 * lookup tables once, and every frame only reads them by elapsed time. It therefore looks identical
 * every time and costs almost nothing. Rendering is one fullscreen veil shader plus a few meshes,
 * with the pixel ratio capped and the loop paused when the hero is off screen.
 *
 * Loaded with a dynamic import by heroLamp() in main.ts, never before the page is visible.
 */
import {
  AdditiveBlending, AmbientLight, CanvasTexture, CatmullRomCurve3, Color, CustomBlending, CylinderGeometry,
  DirectionalLight, DoubleSide, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshPhongMaterial, NormalBlending,
  OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Sprite,
  SpriteMaterial, SplineCurve, TorusGeometry, TubeGeometry, Vector2, Vector3, Vector4, WebGLRenderer,
} from 'three';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ---------- Baked timeline (seconds after the drop) ---------- */
const DROP_AFTER = 150; // ms after the page finished loading
const FPS = 120;
const TAUT = 0.62; // the thread goes taut
const IGNITE = 0.85; // = 1.0 s after load
const SPREAD = 2.4; // seconds for the light to reach the far corner
const BAKE_END = 7;
/* Filament ignition: [seconds after IGNITE, brightness] */
const IGN: [number, number][] = [[0, 0], [0.05, 0.75], [0.11, 0.08], [0.19, 0.95], [0.26, 0.3], [0.33, 0.6], [0.4, 0.2], [0.5, 1]];

const baked = (() => {
  const n = Math.round(BAKE_END * FPS) + 1;
  const fall = new Float32Array(n), stretch = new Float32Array(n), swing = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / FPS;
    if (t < TAUT) fall[i] = 1 - (t / TAUT) ** 2; // 1 = still above the view, 0 = at the hanging height
    else {
      const tau = t - TAUT;
      stretch[i] = 0.4 * Math.exp(-4.2 * tau) * Math.sin(14 * tau); // the thread gives a little, in bulb radii
      swing[i] = Math.exp(-0.62 * tau) * Math.sin((Math.PI * 2 * tau) / 2.5); // unit amplitude
    }
  }
  return { fall, stretch, swing, n };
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
const PALE_RIM = '#aeb8b3'; // glass edge and thread while the hero is dark, so the bulb can be seen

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

/* Glass: fresnel edge, two soft window reflections, a thin rim streak, and a warm inner glow when lit */
const GLASS_VERT = /* glsl */ `
  varying vec3 vN;
  void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GLASS_FRAG = /* glsl */ `
  varying vec3 vN; uniform float uLit; uniform vec3 uRim; uniform vec3 uWarm; uniform float uFade;
  float box(vec2 p, vec2 c, vec2 h, float soft){ vec2 q = abs(p - c) - h; return 1.0 - smoothstep(0.0, soft, max(q.x, q.y)); }
  void main(){
    vec3 n = normalize(vN);
    if (!gl_FrontFacing) n = -n;
    float fres = pow(1.0 - abs(n.z), 2.0);
    vec2 r = -2.0 * n.z * n.xy;
    float win = box(r, vec2(-0.55, 0.5), vec2(0.13, 0.26), 0.14) * 0.85 + box(r, vec2(0.5, 0.15), vec2(0.07, 0.4), 0.1) * 0.45;
    float streak = smoothstep(0.78, 0.95, n.x) * (1.0 - smoothstep(0.95, 1.0, n.x)) * 0.5;
    float spec = pow(max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0), 40.0);
    vec3 inner = uWarm * uLit * (0.2 + 0.8 * n.z * n.z);
    vec3 col = uRim * (fres * 0.85 + streak) + inner + vec3(win + spec) * (0.55 + 0.45 * fres) + vec3(0.0, 0.03, 0.02) * fres * 0.5;
    float a = clamp(fres * 0.55 + 0.06 + uLit * 0.3 * n.z * n.z + (win + spec) * 0.6 + streak * 0.6, 0.0, 0.94);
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

/* One soft glassy "tink" when the thread goes taut. Only plays if the browser already allows audio
   (the visitor has interacted with the site); otherwise silent. It never throws. */
function makeTink() {
  let ac: AudioContext | null = null;
  try {
    const ua = (navigator as any).userActivation;
    if (ua && !ua.hasBeenActive) return () => {};
    const Ctor = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctor) return () => {};
    ac = new Ctor();
    ac.resume?.().catch(() => {});
  } catch { return () => {}; }
  return () => {
    try {
      if (!ac || ac.state !== 'running') return;
      const t = ac.currentTime;
      const out = ac.createGain();
      const soft = ac.createBiquadFilter();
      soft.type = 'lowpass'; soft.frequency.value = 3600;
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.07, t + 0.004);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
      out.connect(soft).connect(ac.destination);
      [[1, 1], [2.76, 0.5], [5.4, 0.25]].forEach(([m, a]) => {
        const o = ac!.createOscillator(), g = ac!.createGain();
        o.type = 'sine'; o.frequency.value = 1180 * m; g.gain.value = a;
        o.connect(g).connect(out); o.start(t); o.stop(t + 0.7);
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
  scene.add(new AmbientLight(0xffffff, 1.2));
  const sun = new DirectionalLight(0xfff1dc, 2.6);
  sun.position.set(-0.6, 0.7, 1);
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
  const brassBase = new Color(0x9c7a45);
  const brass = new MeshPhongMaterial({ color: brassBase, specular: 0xffe7b0, shininess: 70, transparent: true });
  const insulator = new MeshPhongMaterial({ color: 0x15130f, specular: 0x444444, shininess: 30, transparent: true });
  const threadMat = new MeshBasicMaterial({ color: 0xffffff, transparent: true });
  const wireMat = new MeshBasicMaterial({ color: 0x7c817e, transparent: true, depthTest: false });
  const stemMat = new MeshBasicMaterial({ color: 0xdfe6e2, transparent: true, opacity: 0.3, depthTest: false });
  const thinPlane = new PlaneGeometry(1, 1);
  let glowKey: 'light' | 'dark' = 'light';

  /* The rig: a pivot far above the view, the thread, and the bulb hanging from it (screw cap on top) */
  let rig: {
    pivot: Group; body: Group; thread: Mesh; r: number; H: number; capH: number;
    glass: ShaderMaterial; fil: MeshBasicMaterial; core: SpriteMaterial; halo: SpriteMaterial; haloSprite: Sprite; coreSprite: Sprite;
  } | null = null;
  let W = 1, CH = 1, navH = 76;

  const theme = () => {
    glowKey = root.dataset.theme === 'dark' ? 'dark' : 'light';
    const t = THEMES[glowKey];
    dusk.set(t.dusk); warm.set(t.warm); rim.set(t.rim);
    if (rig) { rig.halo.blending = t.halo; rig.halo.needsUpdate = true; }
  };

  const title = hero.querySelector('[data-hero-title]') as HTMLElement | null;
  const content = hero.querySelector('[data-hero-content]') as HTMLElement | null;
  const fontPx = () => (title ? parseFloat(getComputedStyle(title).fontSize) || 120 : 120);

  const build = () => {
    if (rig) {
      scene.remove(rig.pivot);
      rig.pivot.traverse((o: any) => { if (o.geometry && o.geometry !== thinPlane) o.geometry.dispose(); });
      rig.glass.dispose(); rig.fil.dispose(); rig.halo.dispose(); rig.core.dispose();
    }
    const r = fontPx() * 0.57; // 1.5x the earlier bulb; scales with the headline so it fits at every width
    const capH = r * 0.9, glassLen = r * 2.85, H = capH + glassLen;
    const pivot = new Group();
    const body = new Group(); // origin = where the thread ties on (top of the brass cap), y points up
    pivot.add(body);

    const thread = new Mesh(thinPlane, threadMat);
    thread.renderOrder = 2;
    pivot.add(thread);

    // Eyelet the thread is tied to, brass holder sleeve, threaded screw cap with real ridges, dark insulator band
    const eye = new Mesh(new TorusGeometry(r * 0.11, r * 0.022, 8, 20), brass);
    eye.position.y = r * 0.08; eye.renderOrder = 2;
    const sleeve = new Mesh(new CylinderGeometry(r * 0.46, r * 0.46, r * 0.26, 28), brass);
    sleeve.position.y = -r * 0.1; sleeve.renderOrder = 2;
    const profile: Vector2[] = [];
    const y0 = -r * 0.23, y1 = -r * 0.82;
    for (let i = 0; i <= 56; i++) {
      const u = i / 56;
      profile.push(new Vector2(r * 0.405 + Math.sin(u * Math.PI * 2 * 4.5) * 0.028 * r, lerp(y0, y1, u)));
    }
    const screw = new Mesh(new LatheGeometry(profile, 36), brass);
    screw.renderOrder = 2;
    const band = new Mesh(new CylinderGeometry(r * 0.4, r * 0.38, r * 0.08, 28), insulator);
    band.position.y = -r * 0.86; band.renderOrder = 2;

    // Glass envelope: a pear-shaped lathe with a rounded tip
    const gp = new SplineCurve([
      [0.4, 0], [0.44, -0.18], [0.58, -0.5], [0.8, -0.9], [0.95, -1.3], [1.0, -1.65], [0.95, -2.05], [0.78, -2.45], [0.48, -2.74], [0.2, -2.84], [0.0, -2.85],
    ].map(([x, y]) => new Vector2(x * r, y * r))).getPoints(60);
    const glass = new ShaderMaterial({
      vertexShader: GLASS_VERT, fragmentShader: GLASS_FRAG, transparent: true, depthWrite: false, side: DoubleSide,
      uniforms: { uLit: { value: 0 }, uRim: { value: rimNow }, uWarm: { value: warm }, uFade: { value: 1 } },
    });
    const env = new Mesh(new LatheGeometry(gp, 48), glass);
    env.position.y = -capH; env.renderOrder = 3;

    // Inside: glass stem, two lead wires, two supports and a hairpin tungsten filament (a real coil)
    const stemTop = -capH, stemBot = -capH - r * 1.0;
    const stem = new Mesh(thinPlane, stemMat);
    stem.scale.set(r * 0.07, Math.abs(stemBot - stemTop), 1);
    stem.position.y = (stemTop + stemBot) / 2; stem.renderOrder = 3;
    const fx = r * 0.27, fTop = -capH - r * 1.42, fBot = -capH - r * 1.98;
    const wire = (x0: number, ya: number, x1: number, yb: number, w = 1.2) => {
      const m = new Mesh(thinPlane, wireMat);
      const dx = x1 - x0, dy = yb - ya;
      m.scale.set(Math.max(w, r * 0.014), Math.hypot(dx, dy), 1);
      m.position.set((x0 + x1) / 2, (ya + yb) / 2, 0);
      m.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
      m.renderOrder = 3;
      return m;
    };
    const leads = [wire(-r * 0.05, stemBot, -fx, fTop), wire(r * 0.05, stemBot, fx, fTop)];
    const hooks = [wire(-r * 0.05, stemBot + r * 0.06, -fx, fTop + r * 0.1, 1), wire(r * 0.05, stemBot + r * 0.06, fx, fTop + r * 0.1, 1)];
    const base: [number, number][] = [];
    const seg = 40;
    for (let s = 0; s <= seg; s++) base.push([-fx, lerp(fTop, fBot, s / seg)]);
    for (let s = 1; s < 14; s++) { const a = (s / 14) * Math.PI; base.push([-fx * Math.cos(a), fBot - Math.sin(a) * fx * 0.8]); }
    for (let s = 0; s <= seg; s++) base.push([fx, lerp(fBot, fTop, s / seg)]);
    const cr = r * 0.022;
    const pts = base.map(([x, y], i) => { const ph = i * 0.9; return new Vector3(x + Math.sin(ph) * cr, y, Math.cos(ph) * cr); });
    const fil = new MeshBasicMaterial({ color: 0xff8f3a, transparent: true, depthTest: false });
    const coil = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts), pts.length * 2, Math.max(0.8, r * 0.014), 4), fil);
    coil.renderOrder = 5;

    // Glows: a tight core on the filament and a wide halo around the whole bulb
    const core = new SpriteMaterial({ map: haloTex, transparent: true, depthTest: false, depthWrite: false, color: 0xffd9a0, blending: AdditiveBlending });
    const coreSprite = new Sprite(core);
    coreSprite.scale.setScalar(r * 1.7); coreSprite.position.y = (fTop + fBot) / 2; coreSprite.renderOrder = 6;
    const halo = new SpriteMaterial({ map: haloTex, transparent: true, depthTest: false, depthWrite: false, color: 0xffa860 });
    const haloSprite = new Sprite(halo);
    haloSprite.scale.setScalar(r * 6); haloSprite.position.y = -capH - r * 1.5; haloSprite.renderOrder = 5;

    body.add(eye, sleeve, screw, band, env, stem, ...leads, ...hooks, coil, coreSprite, haloSprite);
    scene.add(pivot);
    rig = { pivot, body, thread, r, H, capH, glass, fil, core, halo, haloSprite, coreSprite };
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

  /* ---------- Where it hangs: just above "Rooms" (the "m" on desktop, the end of the "s" on phones) ---------- */
  const measureCtx = document.createElement('canvas').getContext('2d')!;
  let rangeCache: { phone: boolean; range: Range } | null = null;
  const findLetter = (phone: boolean) => {
    if (!title) return null;
    if (rangeCache && rangeCache.phone === phone && title.contains(rangeCache.range.startContainer)) return rangeCache.range;
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const i = (n.textContent || '').indexOf('Rooms');
      if (i >= 0) {
        const k = i + (phone ? 4 : 3);
        const range = document.createRange(); range.setStart(n, k); range.setEnd(n, k + 1);
        rangeCache = { phone, range };
        return range;
      }
    }
    return null;
  };
  const target = { x: 300, y: 260 }; // x: thread; y: top edge of the letters
  const measure = () => {
    const phone = W < 900;
    const range = findLetter(phone);
    if (!range || !title) return;
    const rc = range.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    if (!rc.width) return;
    const cs = getComputedStyle(title);
    measureCtx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = measureCtx.measureText(phone ? 's' : 'm');
    const fontAsc = m.fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.95;
    const inkAsc = m.actualBoundingBoxAscent ?? parseFloat(cs.fontSize) * 0.5;
    const r = rig ? rig.r : parseFloat(cs.fontSize) * 0.57;
    target.x = phone ? rc.right - cr.left - r * 0.1 : rc.left + rc.width / 2 - cr.left;
    target.y = rc.top + (fontAsc - inkAsc) - cr.top + parseFloat(cs.fontSize) * 0.035;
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
  const tink = makeTink();
  // If the scene is ready late, shift the whole timeline so the drop is still seen
  const dropAt = Math.max(readyAt + DROP_AFTER, performance.now() + 150);
  let tinked = false, hot = 0, flick = 1, nextFlick = 0, running = false, raf = 0, visible = true;
  const ember = new Color('#ff8f3a'), bright = new Color('#ffe2a8'), white = new Color('#fff6dc');
  const v = new Vector3();

  const frame = (now: number) => {
    raf = 0;
    if (!running || !rig) return;
    const b = rig, r = b.r;
    const t = (now - dropAt) / 1000; // seconds since the drop (negative before it)
    const th = THEMES[glowKey];
    measure();

    // Geometry: the glass tip hangs just above the letters on a long thread from a virtual pivot far above the view
    const tt = Math.max(0, t);
    const attEq = target.y - r * 0.08 - b.H; // y of the thread tie point when hanging still
    const fall = at(baked.fall, tt), stretch = at(baked.stretch, tt), swing = at(baked.swing, tt);
    const D = attEq + b.H + 20; // from fully above the view down to the hanging height
    const att = attEq - D * fall + stretch * r;
    const pivotY = attEq - b.H * 3.2;
    const Lp = att - pivotY;
    const ang = (swing * r * 0.8) / (b.H * 3.2); // swing amplitude: about 0.8 bulb radii sideways
    b.pivot.position.set(target.x, -pivotY, 0);
    b.pivot.rotation.z = ang; // positive: the bulb swings toward +x
    b.body.position.y = -Lp;
    b.thread.scale.set(Math.max(1.3, r * 0.022), Lp, 1);
    b.thread.position.y = -Lp / 2;
    b.pivot.visible = t > -0.05;
    b.pivot.updateMatrixWorld(true);

    // The glass center in canvas coordinates (for hover and the light)
    v.set(0, -b.capH - r * 1.45, 0);
    b.body.localToWorld(v);
    const cx = v.x, cy = -v.y;

    if (!tinked && t >= TAUT) { tinked = true; tink(); }

    // The bulb stays by its word when the hero is scrolled, and fades with the headline
    const fade = content ? clamp(parseFloat(content.style.opacity || '1')) : 1;

    // Light: ignition, then a front spreads out from the bulb until the whole hero is bright
    const ti = t - IGNITE;
    const ign = ignition(ti);
    const spread = ti > 0.3 ? 1 - Math.pow(1 - clamp((ti - 0.3) / SPREAD), 3) : 0;
    const reach = Math.hypot(Math.max(cx, W - cx), Math.max(cy, CH - cy)) * 1.25;

    // Hover: the filament burns brighter and flickers (only once the bulb is lit)
    const dist = Math.hypot(px - cx, py - cy);
    const hovering = ign > 0.9 && dist < r * 1.5 && (ptype !== 'touch' || now < touchUntil);
    hot += ((hovering ? 1 : 0) - hot) * 0.18;
    if (now > nextFlick) {
      flick = Math.random() < 0.2 ? 0.3 + 0.25 * Math.random() : 0.82 + 0.18 * Math.random();
      nextFlick = now + 35 + Math.random() * 60;
    }
    const burn = 1 + hot * (0.9 * flick - 0.1);
    const level = ign * lerp(1, burn, hot);

    darkMat.uniforms.uL.value.set(cx, cy, Math.max(1, reach * spread), ign);
    darkMat.uniforms.uDark.value = th.dark * (1 - smooth(0.78, 1, spread));
    darkMat.uniforms.uGlow.value = th.glow * (0.7 + 0.6 * spread);
    veil.visible = darkMat.uniforms.uDark.value > 0.003;

    rimNow.copy(pale).lerp(rim, smooth(0.1, 0.9, spread));
    threadMat.color.copy(rimNow);
    threadMat.opacity = fade;
    b.glass.uniforms.uLit.value = ign * (0.7 + 0.5 * (level - ign));
    b.glass.uniforms.uFade.value = fade;
    brass.color.copy(brassBase).multiplyScalar(0.5 + 0.5 * Math.max(ign, spread));
    brass.opacity = fade; insulator.opacity = fade; wireMat.opacity = fade; stemMat.opacity = 0.3 * fade;
    b.fil.color.copy(ember).lerp(bright, clamp(ign * 0.8)).lerp(white, clamp((level - 1) * 1.1));
    b.fil.opacity = (0.3 + 0.7 * clamp(level)) * fade;
    b.core.color.copy(ember).lerp(white, clamp(ign * 0.6 + (level - 1)));
    b.core.opacity = clamp(level * 0.75) * fade;
    b.coreSprite.scale.setScalar(r * (1.7 + 0.9 * Math.max(0, level - 1)));
    b.halo.color.copy(ember).lerp(bright, clamp(spread)).lerp(white, clamp((level - 1) * 0.8));
    b.halo.opacity = clamp(level * (glowKey === 'dark' ? 0.9 : 0.5)) * fade;
    b.haloSprite.scale.setScalar(r * (6 + 2.4 * Math.max(0, level - 1)));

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

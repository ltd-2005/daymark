/* Motion & Interactive Mechanics demos. One rAF loop for all of them, running only while a demo is on screen.
   Scroll reads are cached (document offsets measured when a demo appears or the window resizes);
   every write is a transform, an opacity or a custom property. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

interface Demo { el: HTMLElement; visible: boolean; measure(): void; step(dt: number, t: number, s: Scroll): boolean }
interface Scroll { y: number; v: number }

const demos: Demo[] = [];
let raf = 0;
let last = 0;
let lastY = scrollY;
const sc: Scroll = { y: scrollY, v: 0 };

function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05) || 0.016;
  last = now;
  sc.y = scrollY;
  sc.v += ((sc.y - lastY) / dt - sc.v) * damp(10, dt);
  lastY = sc.y;
  let live = false;
  for (const d of demos) if (d.visible && d.step(dt, now / 1000, sc)) live = true;
  raf = live ? requestAnimationFrame(frame) : 0;
}
function wake() { if (!raf) { last = performance.now(); lastY = scrollY; raf = requestAnimationFrame(frame); } }

function register(d: Demo) {
  demos.push(d);
  d.measure();
  new IntersectionObserver(([e]) => { d.visible = e.isIntersecting; if (d.visible) { d.measure(); wake(); } }, { rootMargin: '60px' }).observe(d.el);
}

/* 01 Scroll parallax: each layer moves at its own fraction of the scroll speed */
function parallax(el: HTMLElement) {
  const layers = $$<HTMLElement>('[data-rel]', el).map((l) => ({ l, rel: Number(l.dataset.rel), cur: NaN }));
  let top = 0, h = 1;
  const d: Demo = {
    el, visible: false,
    measure() { const r = el.getBoundingClientRect(); top = r.top + scrollY; h = r.height; },
    step(_dt, _t, s) {
      // -1 when the scene is a screen below the middle of the view, +1 when it is a screen above
      const p = clamp((s.y + innerHeight / 2 - (top + h / 2)) / ((innerHeight + h) / 2), -1, 1);
      for (const L of layers) {
        const y = Math.round(p * (1 - L.rel) * h * 0.3 * 10) / 10;
        if (y !== L.cur) { L.cur = y; L.l.style.transform = `translate3d(0,${y}px,0)`; }
      }
      return true; // cheap: skips writes when nothing changed
    },
  };
  if (reduced) { layers.forEach((L) => { L.l.style.transform = ''; }); return; }
  register(d);
  addEventListener('resize', () => d.measure());
}

/* 02 Micro-interactions */
function microInteractions(lab: HTMLElement) {
  const btn = $<HTMLButtonElement>('[data-mx-morph]', lab);
  const status = $('[data-mx-status]', lab);
  if (btn) {
    const fixWidth = () => { btn.style.removeProperty('--w'); btn.style.setProperty('--w', `${btn.offsetWidth}px`); };
    fixWidth();
    addEventListener('resize', () => { if (!btn.classList.contains('is-busy') && !btn.classList.contains('is-done')) fixWidth(); });
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      btn.disabled = true;
      btn.classList.add('is-busy');
      if (status) status.textContent = 'Sending';
      setTimeout(() => {
        btn.classList.replace('is-busy', 'is-done');
        if (status) status.textContent = 'Sent';
        setTimeout(() => {
          btn.classList.remove('is-done');
          btn.disabled = false;
          if (status) status.textContent = '';
        }, 1800);
      }, reduced ? 400 : 1100);
    });
  }

  const heart = $<HTMLButtonElement>('[data-mx-heart]', lab);
  const n = heart && $('.mx-heart__n', heart);
  if (heart && n) {
    let count = 128;
    heart.addEventListener('click', () => {
      const on = heart.getAttribute('aria-pressed') !== 'true';
      heart.setAttribute('aria-pressed', String(on));
      count += on ? 1 : -1;
      n.textContent = String(count);
      heart.classList.remove('is-pulse');
      if (on && !reduced) { void heart.offsetWidth; heart.classList.add('is-pulse'); }
    });
    heart.addEventListener('animationend', () => heart.classList.remove('is-pulse'));
  }

  // Custom cursor: a ring that follows the pointer inside this box only, and grows into an "Open" disc over links
  const stage = $('[data-mx-cursor]', lab);
  const ring = stage && $('.mx__ring', stage);
  if (!stage || !ring || !fine || reduced) return;
  lab.classList.add('is-live');
  let tx = 0, ty = 0, x = 0, y = 0, scale = 1, want = 1, box: DOMRect | null = null, active = false;
  const d: Demo = {
    el: stage, visible: false, measure() {},
    step(dt) {
      if (!active) return false;
      x += (tx - x) * damp(16, dt); y += (ty - y) * damp(16, dt); scale += (want - scale) * damp(14, dt);
      ring.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scale.toFixed(3)})`;
      return Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(want - scale) > 0.01 || stage.classList.contains('is-in');
    },
  };
  demos.push(d);
  new IntersectionObserver(([e]) => { d.visible = e.isIntersecting; }, { rootMargin: '60px' }).observe(stage);
  stage.addEventListener('pointerenter', (e) => {
    box = stage.getBoundingClientRect();
    tx = x = e.clientX - box.left; ty = y = e.clientY - box.top;
    active = true; stage.classList.add('is-in'); wake();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!box) return;
    tx = e.clientX - box.left; ty = e.clientY - box.top;
    const over = !!(e.target as Element).closest('a');
    ring.classList.toggle('is-link', over);
    want = over ? 1.55 : 1;
    wake();
  });
  stage.addEventListener('pointerleave', () => { stage.classList.remove('is-in'); ring.classList.remove('is-link'); want = 1; active = false; });
}

/* 03 Kinetic typography */
function kinetic(el: HTMLElement) {
  const line = $('[data-kt-hover]', el);
  const letters = line ? $$<HTMLElement>('.kt__c', line) : [];
  const slides = $$<HTMLElement>('[data-kt-slide]', el).map((l) => ({ l, dir: Number(l.dataset.ktSlide), x: 0, sx: 1, kx: 0 }));
  if (reduced || !line) { letters.forEach((c) => c.style.setProperty('--k', '0.25')); return; }
  const ks = letters.map(() => 0);
  let xs: number[] = [], left = 0, R = 120, top = 0, h = 1, px = NaN, hover = false;
  const d: Demo = {
    el, visible: false,
    measure() {
      const r = line.getBoundingClientRect();
      left = r.left; R = parseFloat(getComputedStyle(line).fontSize) * 2.2;
      xs = letters.map((c) => { const q = c.getBoundingClientRect(); return q.left - r.left + q.width / 2; });
      const er = el.getBoundingClientRect(); top = er.top + scrollY; h = er.height;
    },
    step(dt, t, s) {
      // Letters near the pointer (or a slow traveling wave on touch screens) get heavier and warmer
      const focus = hover ? px - left : fine ? NaN : (0.5 + 0.5 * Math.sin(t * 0.9)) * (xs[xs.length - 1] ?? 0);
      for (let i = 0; i < letters.length; i++) {
        let target = 0;
        if (!Number.isNaN(focus)) { const q = Math.abs(xs[i] - focus) / R; if (q < 1) { const u = 1 - q; target = u * u * (3 - 2 * u); } }
        const nk = ks[i] + (target - ks[i]) * damp(target > ks[i] ? 16 : 3.2, dt);
        if (Math.abs(nk - ks[i]) > 0.002) { ks[i] = nk; letters[i].style.setProperty('--k', nk.toFixed(3)); }
      }
      // Lines slide opposite ways with scroll position and stretch with scroll speed
      const p = clamp((s.y + innerHeight / 2 - (top + h / 2)) / ((innerHeight + h) / 2), -1, 1);
      const stretch = 1 + clamp(Math.abs(s.v) / 5000, 0, 0.16);
      const lean = clamp(s.v / -260, -9, 9);
      for (const L of slides) {
        L.x += (p * L.dir * 9 - L.x) * damp(8, dt);
        L.sx += (stretch - L.sx) * damp(9, dt);
        L.kx += (lean - L.kx) * damp(9, dt);
        L.l.style.transform = `translate3d(${L.x.toFixed(2)}%,0,0) scaleX(${L.sx.toFixed(3)}) skewX(${L.kx.toFixed(2)}deg)`;
      }
      return true;
    },
  };
  register(d);
  addEventListener('resize', () => d.measure());
  if (fine) {
    const move = (e: PointerEvent) => { px = e.clientX; hover = true; wake(); };
    line.addEventListener('pointerenter', move);
    line.addEventListener('pointermove', move);
    line.addEventListener('pointerleave', () => { hover = false; });
  }
}

/* 04 Cursor parallax: the scene tilts toward the pointer and each layer pans by its own depth */
function cursorPan(el: HTMLElement) {
  const scene = $('[data-cp-scene]', el);
  if (!scene || reduced) return;
  const layers = $$<HTMLElement>('[data-depth]', scene).map((l) => ({ l, z: Number(l.dataset.depth) }));
  let nx = 0, ny = 0, cx = 0, cy = 0, box: DOMRect | null = null, hover = false;
  const d: Demo = {
    el, visible: false, measure() {},
    step(dt, t) {
      // Without a hover pointer the scene sways on its own
      const tx = hover ? nx : fine ? 0 : Math.sin(t * 0.55) * 0.7;
      const ty = hover ? ny : fine ? 0 : Math.cos(t * 0.4) * 0.5;
      cx += (tx - cx) * damp(6, dt); cy += (ty - cy) * damp(6, dt);
      scene.style.transform = `rotateY(${(cx * 9).toFixed(2)}deg) rotateX(${(-cy * 7).toFixed(2)}deg)`;
      for (const L of layers) L.l.style.transform = `translate3d(${(cx * L.z * 26).toFixed(1)}px,${(cy * L.z * 20).toFixed(1)}px,0)`;
      return hover || !fine || Math.abs(cx - tx) > 0.002 || Math.abs(cy - ty) > 0.002;
    },
  };
  register(d);
  const move = (e: PointerEvent) => {
    if (!box) box = el.getBoundingClientRect();
    nx = clamp(((e.clientX - box.left) / box.width) * 2 - 1, -1, 1);
    ny = clamp(((e.clientY - box.top) / box.height) * 2 - 1, -1, 1);
    hover = true; wake();
  };
  if (fine) {
    el.addEventListener('pointerenter', (e) => { box = el.getBoundingClientRect(); move(e); });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', () => { hover = false; box = null; wake(); });
  }
}

function boot() {
  const lab = $('[data-lab]');
  if (!lab) return;
  const px = $('[data-lab-px]', lab);
  const kt = $('[data-lab-kt]', lab);
  const cp = $('[data-lab-cp]', lab);
  const mx = $('.mx', lab);
  if (px) parallax(px);
  if (mx) microInteractions(mx);
  if (kt) kinetic(kt);
  if (cp) cursorPan(cp);
}

const ready = (document as any).fonts?.ready ?? Promise.resolve();
ready.then(boot);

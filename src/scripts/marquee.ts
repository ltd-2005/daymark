/* Marquees: one rAF loop for all bands, only while a band is on screen.
   Motion is a single translate3d on each track. Weight and color react through a --k (0..1)
   custom property on the letters near the pointer, and ease back after. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

interface Band {
  el: HTMLElement; track: HTMLElement; dir: number; speed: number;
  W: number; offset: number; tx: number; scale: number;
  xs: number[]; cs: HTMLElement[]; ks: number[]; left: number; R: number;
  visible: boolean; hover: boolean; px: number; busy: boolean;
}

const bands: Band[] = [];
let raf = 0;
let last = 0;

function measure(b: Band) {
  const group = b.track.firstElementChild as HTMLElement;
  b.W = group.getBoundingClientRect().width;
  const need = Math.ceil(b.el.clientWidth / b.W) + 1;
  while (b.track.children.length < need) b.track.appendChild(group.cloneNode(true));
  const t0 = b.track.getBoundingClientRect().left;
  b.cs = Array.from(b.track.querySelectorAll<HTMLElement>('.mq__c'));
  b.xs = b.cs.map((c) => { const r = c.getBoundingClientRect(); return r.left - t0 + r.width / 2; });
  b.ks = b.cs.map((c) => parseFloat(c.style.getPropertyValue('--k')) || 0);
  b.left = b.el.getBoundingClientRect().left;
  b.R = parseFloat(getComputedStyle(b.el).fontSize) * 2.4;
}

function frame(now: number) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  let live = false;
  for (const b of bands) {
    if (!b.visible && !b.busy) continue;
    live = true;
    // Travel, slowing a little under the pointer so the letters can be read
    const want = b.hover && fine ? 0.35 : 1;
    b.scale += (want - b.scale) * (1 - Math.exp(-dt * 5));
    b.offset = (b.offset + b.speed * b.scale * dt) % b.W;
    b.tx = b.dir > 0 ? -b.offset : b.offset - b.W;
    b.track.style.transform = `translate3d(${b.tx.toFixed(2)}px,0,0)`;
    // Letters lean toward the pointer (or toward the middle of the screen on touch devices)
    let focus = NaN, power = 0;
    if (b.hover) { focus = b.px - b.left - b.tx; power = 1; }
    else if (!fine && b.visible) { focus = innerWidth / 2 - b.left - b.tx; power = 0.55; }
    let any = false;
    for (let i = 0; i < b.cs.length; i++) {
      let target = 0;
      if (power) {
        const d = Math.abs(b.xs[i] - focus) / b.R;
        if (d < 1) { const s = 1 - d; target = s * s * (3 - 2 * s) * power; }
      }
      const k = b.ks[i];
      const rate = target > k ? 16 : 3.2; // quick to rise, slow to ease back
      const nk = k + (target - k) * (1 - Math.exp(-dt * rate));
      if (Math.abs(nk - k) > 0.002 || (target === 0 && nk > 0)) {
        const v = target === 0 && nk < 0.01 ? 0 : nk;
        b.ks[i] = v;
        b.cs[i].style.setProperty('--k', v.toFixed(3));
      }
      if (b.ks[i] > 0) any = true;
    }
    b.busy = any || b.hover;
  }
  raf = live ? requestAnimationFrame(frame) : 0;
}

function wake() {
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}

function init(el: HTMLElement) {
  const track = el.querySelector<HTMLElement>('[data-mq-track]')!;
  const b: Band = {
    el, track, dir: Number(el.dataset.dir) || 1, speed: Number(el.dataset.speed) || 70,
    W: 1, offset: 0, tx: 0, scale: 1, xs: [], cs: [], ks: [], left: 0, R: 200,
    visible: false, hover: false, px: 0, busy: false,
  };
  bands.push(b);
  measure(b);
  new IntersectionObserver(([e]) => { b.visible = e.isIntersecting; if (b.visible) { b.left = el.getBoundingClientRect().left; wake(); } }, { rootMargin: '80px' }).observe(el);
  const move = (e: PointerEvent) => { b.px = e.clientX; b.hover = true; wake(); };
  el.addEventListener('pointerenter', move);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerdown', move);
  const leave = () => { b.hover = false; wake(); };
  el.addEventListener('pointerleave', leave);
  el.addEventListener('pointercancel', leave);
  el.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });
}

function boot() {
  if (reduced) return;
  document.querySelectorAll<HTMLElement>('[data-mq]').forEach(init);
  let t = 0;
  addEventListener('resize', () => { clearTimeout(t); t = window.setTimeout(() => bands.forEach(measure), 150); });
}

const ready = (document as any).fonts?.ready ?? Promise.resolve();
ready.then(boot);

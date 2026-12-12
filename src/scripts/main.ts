import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const EASE = 'expo.out';
if (reduced) root.classList.add('reduced');

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s as any) as T | null;
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => Array.from(c.querySelectorAll<T>(s as any)) as T[];

/* --------------------------------------------------------------------------
   Smooth scroll (ease-out), driven by GSAP's ticker so ScrollTrigger stays in sync
   -------------------------------------------------------------------------- */
let lenis: Lenis | null = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo = (target: number | string | HTMLElement) => {
  if (lenis) lenis.scrollTo(target as any, { duration: 1.6, offset: typeof target === 'number' ? 0 : -90 });
  else if (typeof target === 'number') window.scrollTo(0, target);
  else (typeof target === 'string' ? $(target) : target)?.scrollIntoView();
};

/* --------------------------------------------------------------------------
   Scrollbar that never disappears.
   - The page bar is always rendered (CSS: overflow-y: scroll). While Lenis is stopped
     (loader, menu, lightbox, transitions) we block input here instead of using overflow:hidden.
   - If the browser draws an overlay bar that auto-hides (macOS, iOS, Android), a fixed
     draggable indicator takes over.
   -------------------------------------------------------------------------- */
const scrollKeys = new Set([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown']);
const isLocked = () => !!lenis?.isStopped;
const inField = (t: EventTarget | null) => t instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
// A non-passive wheel/touchmove listener makes the browser wait for the main thread before every scroll,
// so it exists only while Lenis is stopped (loader, menu, lightbox, transitions).
const blockScroll = (e: Event) => e.preventDefault();
const setBlock = (on: boolean) => {
  const m = on ? addEventListener : removeEventListener;
  m('wheel', blockScroll, { passive: false });
  m('touchmove', blockScroll, { passive: false });
};
if (lenis) {
  const stop = lenis.stop.bind(lenis), start = lenis.start.bind(lenis);
  lenis.stop = () => { stop(); setBlock(true); };
  lenis.start = () => { start(); setBlock(false); };
}
addEventListener('keydown', (e) => { if (isLocked() && scrollKeys.has(e.key) && !inField(e.target) && !(e.target instanceof HTMLButtonElement && e.key === ' ')) e.preventDefault(); });

const sbar = document.createElement('div');
sbar.className = 'sbar';
sbar.setAttribute('aria-hidden', 'true');
sbar.innerHTML = '<div class="sbar__track"></div><div class="sbar__thumb"></div>';
document.body.appendChild(sbar);
const sbThumb = sbar.querySelector<HTMLElement>('.sbar__thumb')!;
let sbDrag: { y: number; top: number } | null = null;
const sbLayout = () => {
  const de = document.documentElement;
  const overlay = innerWidth - de.clientWidth < 2; // no gutter means an overlay bar
  sbar.classList.toggle('is-on', overlay);
  if (!overlay) return;
  const max = Math.max(1, de.scrollHeight - innerHeight);
  const h = Math.max(40, (innerHeight / Math.max(de.scrollHeight, 1)) * innerHeight);
  const top = (scrollY / max) * (innerHeight - h);
  sbThumb.style.height = `${Math.min(h, innerHeight)}px`;
  sbThumb.style.transform = `translateY(${Math.max(0, top)}px)`;
};
sbThumb.addEventListener('pointerdown', (e) => {
  sbThumb.setPointerCapture(e.pointerId);
  sbDrag = { y: e.clientY, top: scrollY };
  sbar.classList.add('is-drag');
  e.preventDefault();
});
sbThumb.addEventListener('pointermove', (e) => {
  if (!sbDrag) return;
  const de = document.documentElement;
  const h = sbThumb.offsetHeight;
  const ratio = (de.scrollHeight - innerHeight) / Math.max(1, innerHeight - h);
  const y = sbDrag.top + (e.clientY - sbDrag.y) * ratio;
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
});
const sbEnd = () => { sbDrag = null; sbar.classList.remove('is-drag'); };
sbThumb.addEventListener('pointerup', sbEnd);
sbThumb.addEventListener('pointercancel', sbEnd);
addEventListener('scroll', sbLayout, { passive: true });
addEventListener('resize', sbLayout);
addEventListener('load', sbLayout);
if ('ResizeObserver' in window) new ResizeObserver(sbLayout).observe(document.body);
sbLayout();

/* --------------------------------------------------------------------------
   Pointer: global light position (--px/--py) plus local light on hovered surfaces
   -------------------------------------------------------------------------- */
const pointer = { x: innerWidth / 2, y: innerHeight / 2, tx: 0.5, ty: 0.5, cx: 0.5, cy: 0.5 };
addEventListener('pointermove', (e) => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  pointer.tx = e.clientX / innerWidth; pointer.ty = e.clientY / innerHeight;
  const surface = (e.target as HTMLElement).closest?.<HTMLElement>('.spot, .media, .btn, .svc__row');
  if (surface) {
    const r = surface.getBoundingClientRect();
    surface.style.setProperty('--mx', `${e.clientX - r.left}px`);
    surface.style.setProperty('--my', `${e.clientY - r.top}px`);
  }
}, { passive: true });
if (!reduced) {
  // Window light follows the pointer. The values are written only onto the elements that
  // read them (the hero shaft and any placeholder), and only while those are on screen.
  // Writing them on <html> made every pointer move restyle the whole page (34 s of style
  // recalculation over one scripted scroll at 4x CPU), so never put --px/--py on the root.
  const lit = new Set<HTMLElement>();
  const litIO = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? lit.add(e.target as HTMLElement) : lit.delete(e.target as HTMLElement); }), { rootMargin: '100px' });
  $$<HTMLElement>('.hero__shaft, .ph').forEach((el) => litIO.observe(el));
  let lastX = '', lastY = '';
  gsap.ticker.add(() => {
    if (Math.abs(pointer.tx - pointer.cx) < 0.0005 && Math.abs(pointer.ty - pointer.cy) < 0.0005) return;
    pointer.cx += (pointer.tx - pointer.cx) * 0.06;
    pointer.cy += (pointer.ty - pointer.cy) * 0.06;
    const x = pointer.cx.toFixed(3), y = pointer.cy.toFixed(3);
    const dx = x !== lastX, dy = y !== lastY;
    lastX = x; lastY = y;
    if (!lit.size || (!dx && !dy)) return;
    lit.forEach((el) => { if (dx) el.style.setProperty('--px', x); if (dy) el.style.setProperty('--py', y); });
  });
}

/* Pointer-only extras */
if (finePointer && !reduced) {
  /* Tilt: surfaces lean toward the pointer */
  $$('[data-tilt]').forEach((el) => {
    gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 1, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 1, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 9);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 9);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* --------------------------------------------------------------------------
   Theme toggle with a circular reveal from the button
   -------------------------------------------------------------------------- */
$$('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => { root.dataset.theme = next; try { localStorage.setItem('dm-theme', next); } catch {} };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduced) return apply();
    const x = (e as MouseEvent).clientX || innerWidth - 60;
    const y = (e as MouseEvent).clientY || 40;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 900, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  });
});

/* --------------------------------------------------------------------------
   Navigation: hide on scroll down, glass after scrolling, mega menu, mobile menu
   -------------------------------------------------------------------------- */
const navEl = $('[data-nav]');
const megaEl = $('[data-mega]');
const megaRoot = $('[data-mega-root]');
const megaTrigger = $('[data-mega-trigger]');
const menuEl = $('[data-menu]');
const menuToggle = $('[data-menu-toggle]');
let megaOpen = false;
let menuOpen = false;

ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate: (self) => {
    if (!navEl) return;
    const y = self.scroll();
    navEl.classList.toggle('is-scrolled', y > 24);
    if (megaOpen || menuOpen) return;
    navEl.classList.toggle('is-hidden', self.direction === 1 && y > 320);
  },
});

const setMega = (open: boolean) => {
  if (!megaEl || megaOpen === open) return;
  megaOpen = open;
  megaEl.classList.toggle('is-open', open);
  navEl?.classList.toggle('is-open', open);
  megaEl.setAttribute('aria-hidden', String(!open));
  megaTrigger?.setAttribute('aria-expanded', String(open));
  $$('a', megaEl).forEach((a) => a.setAttribute('tabindex', open ? '0' : '-1'));
};
let megaTimer = 0;
if (megaEl && megaRoot) {
  const enter = () => { clearTimeout(megaTimer); if (matchMedia('(min-width: 1101px)').matches) setMega(true); };
  const leave = () => { megaTimer = window.setTimeout(() => setMega(false), 220); };
  [megaRoot, megaEl].forEach((el) => { el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave); });
  megaTrigger?.addEventListener('focus', enter);
  megaEl.addEventListener('focusout', (e) => { if (!megaEl.contains(e.relatedTarget as Node) && e.relatedTarget !== megaTrigger) setMega(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMega(false); if (menuOpen) setMenu(false); } });
}

const setMenu = (open: boolean) => {
  if (!menuEl) return;
  menuOpen = open;
  menuEl.classList.toggle('is-open', open);
  navEl?.classList.toggle('is-open', open);
  menuEl.setAttribute('aria-hidden', String(!open));
  menuToggle?.setAttribute('aria-expanded', String(open));
  menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  $$('a', menuEl).forEach((a) => a.setAttribute('tabindex', open ? '0' : '-1'));
  if (open) lenis?.stop(); else lenis?.start();
};
menuToggle?.addEventListener('click', () => setMenu(!menuOpen));

/* --------------------------------------------------------------------------
   Page transitions: a curtain with the mark covers the page between routes
   -------------------------------------------------------------------------- */
const curtain = $('[data-curtain]');
const isInternal = (a: HTMLAnchorElement) =>
  a.origin === location.origin && !a.hasAttribute('download') && a.target !== '_blank' &&
  !(a.pathname === location.pathname && a.hash) && !a.href.startsWith('mailto:') && !a.href.startsWith('tel:');

document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest?.('a') as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e as MouseEvent).button !== 0) return;
  if (a.pathname === location.pathname && a.hash) {
    const t = $(a.hash);
    if (t) { e.preventDefault(); scrollTo(t); }
    return;
  }
  if (!isInternal(a)) return;
  if (a.href === location.href) { e.preventDefault(); return; }
  if (expandInto(a)) { e.preventDefault(); return; }
  if (reduced || !curtain) return;
  e.preventDefault();
  try { sessionStorage.setItem('dm-curtain', '1'); } catch {}
  setMenu(false);
  const tl = gsap.timeline({ onComplete: () => { location.href = a.href; } });
  tl.fromTo(curtain, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'expo.inOut' })
    .fromTo($('.mark', curtain), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: EASE }, 0.35);
});
addEventListener('pageshow', (e) => {
  if ((e as PageTransitionEvent).persisted && curtain) {
    gsap.set(curtain, { clipPath: 'inset(100% 0% 0% 0%)' });
    root.classList.remove('is-curtained');
  }
});

/* --------------------------------------------------------------------------
   Split headings and reveals
   -------------------------------------------------------------------------- */
type Split = { lines: Element[]; words: Element[]; revert: () => void };
const splits = new Map<Element, Split>();
const splitLines = (el: HTMLElement): Split => {
  if (splits.has(el)) return splits.get(el)!;
  const s = SplitText.create(el, { type: 'lines', linesClass: 'split-line-inner', mask: 'lines', autoSplit: false }) as unknown as Split;
  splits.set(el, s);
  return s;
};

function revealSplit(el: HTMLElement, delay = 0) {
  const s = splitLines(el);
  return gsap.fromTo(s.lines, { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: EASE, stagger: 0.08, delay });
}

function setupReveals() {
  if (reduced) return;
  $$('[data-split]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    const s = splitLines(el);
    gsap.set(s.lines, { yPercent: 110 });
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => revealSplit(el) });
  });

  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08 }),
  });

  // Photos wipe open from a side that changes from one to the next, the picture settles inside
  const WIPES: Record<string, string> = { bottom: 'inset(100% 0% 0% 0%', left: 'inset(0% 100% 0% 0%', right: 'inset(0% 0% 0% 100%', center: 'inset(50% 50% 50% 50%' };
  const order = ['bottom', 'left', 'right', 'bottom', 'center', 'right'];
  $$('[data-reveal-media]').forEach((el, i) => {
    const inner = $('.media__inner', el);
    const arch = el.classList.contains('media--arch');
    const r = arch ? 'round 50vw 50vw 6px 6px' : 'round 6px';
    const dir = el.dataset.wipe || (arch ? 'bottom' : order[i % order.length]);
    const cap = el.parentElement?.querySelector(':scope > figcaption, :scope > .caption');
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(el, { clipPath: `${WIPES[dir] || WIPES.bottom} ${r})` }, { clipPath: `inset(0% 0% 0% 0% ${r})`, duration: 1.2, ease: 'expo.inOut' });
    if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: EASE }, 0);
    if (cap) { gsap.set(cap, { opacity: 0, y: 16 }); tl.to(cap, { opacity: 1, y: 0, duration: 0.9, ease: EASE }, 0.3); }
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => tl.play() });
  });

  $$('[data-float]').forEach((el) => {
    const speed = parseFloat(el.dataset.float || '0.1');
    gsap.fromTo(el, { y: () => -speed * innerHeight }, { y: () => speed * innerHeight, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  });
}

/* --------------------------------------------------------------------------
   Typewriter paragraphs and image pills
   A thin cursor glides along each line, leaving the text behind it, then
   swings down to the start of the next line.
   -------------------------------------------------------------------------- */
function typeIn(el: HTMLElement) {
  const split = SplitText.create(el, { type: 'lines', linesClass: 'tw-line', autoSplit: false }) as unknown as Split;
  const lines = split.lines as HTMLElement[];
  const host = el.getBoundingClientRect();
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  el.appendChild(cursor);

  const info = lines.map((line) => {
    const r = line.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(line);
    const text = range.getBoundingClientRect();
    return { top: r.top - host.top, height: r.height, width: Math.max(8, Math.ceil(text.right - r.left) + 3) };
  });
  const total = info.reduce((a, b) => a + b.width, 0);
  const speed = Math.max(finePointer ? 900 : 760, total / 3.4); // px per second, long passages speed up

  gsap.set(lines, { '--x': '0px', opacity: 0, yPercent: 16 });
  gsap.set(el, { opacity: 1 });
  gsap.set(cursor, { x: 0, y: info[0].top, height: info[0].height * 0.86, opacity: 0 });

  const tl = gsap.timeline({
    onComplete: () => {
      cursor.remove();
      split.revert();
      el.classList.add('is-typed');
    },
  });
  tl.to(cursor, { opacity: 1, duration: 0.18, ease: 'power1.out' });
  info.forEach((n, i) => {
    const d = n.width / speed;
    tl.to(lines[i], { opacity: 1, yPercent: 0, duration: 0.55, ease: 'power3.out' }, '<');
    tl.to(lines[i], { '--x': `${n.width}px`, duration: d, ease: 'none' }, '<');
    tl.to(cursor, { x: n.width, duration: d, ease: 'none' }, '<');
    const next = info[i + 1];
    if (next) {
      tl.to(cursor, { x: 0, y: next.top, height: next.height * 0.86, duration: 0.2, ease: 'power2.inOut' });
    }
  });
  tl.to(cursor, { opacity: 0, duration: 0.4, ease: 'power1.in' }, '+=0.15');
}

function typewriter() {
  if (reduced) return;
  $$('[data-type]').forEach((el) => {
    gsap.set(el, { opacity: 0 });
    ScrollTrigger.create({ trigger: el, start: 'top 86%', once: true, onEnter: () => typeIn(el) });
  });
}

const PILL_HIDDEN = 'inset(0% 100% 0% 0% round 12px)';
function pillsIn(pills: Element[], delay = 0) {
  if (!pills.length) return;
  pills.forEach((p, i) => {
    const media = $('img, .ph', p as HTMLElement);
    gsap.to(p, { clipPath: 'inset(0% 0% 0% 0% round 12px)', duration: 1.1, ease: 'expo.inOut', delay: delay + i * 0.14, clearProps: 'clipPath' });
    if (media) gsap.fromTo(media, { scale: 1.35 }, { scale: 1, duration: 1.5, ease: EASE, delay: delay + i * 0.14 });
  });
}

function pills() {
  if (reduced) return;
  $$('.pimg:not(.pimg--mq)').forEach((p) => gsap.set(p, { clipPath: PILL_HIDDEN }));
  // Pills in a split heading follow that heading's own reveal; the rest wait for scroll
  $$('[data-split]').forEach((h) => {
    const mine = $$('.pimg', h);
    if (!mine.length || h.closest('[data-hero]')) return;
    ScrollTrigger.create({ trigger: h, start: 'top 88%', once: true, onEnter: () => pillsIn(mine, 0.3) });
  });
  $$('.pimg:not(.pimg--mq)').filter((p) => !p.closest('[data-split], [data-intro-split]')).forEach((p) => {
    ScrollTrigger.create({ trigger: p, start: 'top 92%', once: true, onEnter: () => pillsIn([p], 0.1) });
  });
}

function introPills() {
  if (reduced) return;
  $$('[data-intro-split]').forEach((h, i) => pillsIn($$('.pimg', h), 0.45 + i * 0.1));
}

/* --------------------------------------------------------------------------
   Photo drift: each photo moves a little faster than the page along the scroll
   direction (so photos feel layered), a different depth per photo. Transform only.
   .media__inner extends 9% of the frame past each edge, so +-4.5% of its height
   (about 5% of the frame) never exposes an edge. Does not touch opacity or clipping.
   -------------------------------------------------------------------------- */
function photoDrift() {
  if (reduced) return;
  // Chromium and Safari 26 can run this scroll-linked drift on the compositor (CSS view timeline),
  // which takes 70 scrubbed triggers off the main thread. Other browsers keep the GSAP version below.
  const native = CSS.supports('animation-timeline: view()');
  $$<HTMLElement>('[data-parallax]').forEach((el, i) => {
    const host = el.parentElement!;
    const depth = 0.55 + (((i * 5) % 7) / 6) * 0.45; // 0.55 to 1.0
    const amp = 4.5 * depth;
    if (native) { el.style.setProperty('--amp', amp.toFixed(2)); host.classList.add('drifts'); return; }
    gsap.fromTo(el, { yPercent: amp }, { yPercent: -amp, ease: 'none', force3D: false, scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* Photos near the screen get a compositing layer for their drift; the rest stay flat */
function liveLayers() {
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)), { rootMargin: '150px 0px' });
  $$('.media, .pimg').forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------------------
   Pill pan: the photo inside a heading pill is larger than the pill (CSS) and
   slides around behind it. Mouse: the view follows the pointer, eased. Touch:
   a gentle pan tied to scroll. The pill itself never moves.
   -------------------------------------------------------------------------- */
type PillItem = { el: HTMLElement; mx: number; my: number; qx: (v: number) => void; qy: (v: number) => void };
function pillPan() {
  if (reduced) return;
  const items: PillItem[] = [];
  $$<HTMLElement>('.pimg').forEach((el) => {
    const layer = $<HTMLElement>('picture, .ph', el);
    if (!layer) return;
    items.push({
      el, mx: 0, my: 0,
      qx: gsap.quickTo(layer, 'x', { duration: 1.1, ease: 'power3.out' }),
      qy: gsap.quickTo(layer, 'y', { duration: 1.1, ease: 'power3.out' }),
    });
  });
  if (!items.length) return;
  // Travel is a little under the overhang set in CSS (10% wide, 22% tall), so no edge shows
  const measure = () => items.forEach((it) => { it.mx = it.el.offsetWidth * 0.09; it.my = it.el.offsetHeight * 0.2; });
  measure();
  addEventListener('resize', measure);

  if (finePointer) {
    const seen = new Set<PillItem>();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const it = items.find((x) => x.el === e.target);
      if (!it) return;
      if (e.isIntersecting) seen.add(it); else seen.delete(it);
    }), { rootMargin: '120px' });
    items.forEach((it) => io.observe(it.el));
    const aim = (nx: number, ny: number) => seen.forEach((it) => { it.qx(-nx * it.mx); it.qy(-ny * it.my); });
    addEventListener('pointermove', (e) => aim((e.clientX / innerWidth - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2), { passive: true });
    document.documentElement.addEventListener('pointerleave', () => aim(0, 0));
  } else {
    items.forEach((it) => ScrollTrigger.create({
      trigger: it.el, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { const t = (self.progress - 0.5) * 2; it.qx(-t * it.mx * 0.8); it.qy(t * it.my * 0.6); },
    }));
  }
}

/* --------------------------------------------------------------------------
   Home: hero window opens into the room
   -------------------------------------------------------------------------- */
function heroIntro() {
  const hero = $('[data-hero]');
  if (!hero) return;
  const title = $('[data-hero-title]', hero)!;
  const stage = $('[data-hero-stage]', hero)!;
  const fades = $$('[data-hero-fade]', hero);
  const aside = $('[data-hero-aside]', hero);
  if (reduced) {
    if (matchMedia('(min-width: 900px)').matches) gsap.set(stage, { clipPath: archClip(0) });
    return;
  }
  const s = splitLines(title);
  const tl = gsap.timeline();
  const desktop = matchMedia('(min-width: 900px)').matches;
  tl.fromTo(s.lines, { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, duration: 1.5, ease: EASE, stagger: 0.12 }, 0.1)
    .call(() => { s.revert(); splits.delete(title); scatterLetters(); }, [], 1.8)
    .fromTo(fades, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.1 }, 0.5);
  if (desktop) {
    tl.fromTo(stage, { clipPath: archClip(1) }, { clipPath: archClip(0), duration: 1.8, ease: 'expo.inOut' }, 0)
      .fromTo($('[data-hero-scale]', hero), { scale: 1.3 }, { scale: 1.12, duration: 2.2, ease: EASE }, 0);
    if (aside) tl.fromTo(aside, { opacity: 0, y: 80, rotate: -6 }, { opacity: 1, y: 0, rotate: 0, duration: 1.6, ease: EASE }, 0.7);
  } else {
    tl.fromTo(stage, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' }, 0.2);
  }
}

/* --------------------------------------------------------------------------
   Hero: on hover the word "light" grows a little toward the lower right and lights up,
   letter by letter. HERO_GROW is also counted in fitHeroTitle(), so the grown word can
   never reach the arched photo. Fine pointers only. Under reduced motion it only lights up.
   -------------------------------------------------------------------------- */
const HERO_GROW = 1.12;
function scatterLetters() {
  const word = $('[data-scatter]');
  if (!word || !finePointer) return;
  $$('.scatter__ch', word).forEach((c, i) => c.style.setProperty('--i', String(i)));
  gsap.set(word, { transformOrigin: '0% 15%' });
  const set = (on: boolean) => {
    word.classList.toggle('is-lit', on);
    if (reduced) return;
    gsap.to(word, { scale: on ? HERO_GROW : 1, duration: on ? 0.7 : 0.9, ease: on ? 'expo.out' : 'power3.out', overwrite: 'auto' });
  };
  word.addEventListener('pointerenter', () => set(true));
  word.addEventListener('pointerleave', () => set(false));
}

/* Hero: shrink the headline when needed so it never runs into the arched photo */
const HERO_GAP = () => Math.max(56, innerWidth * 0.045);
function fitHeroTitle() {
  const t = $('[data-hero-title]');
  if (!t) return;
  t.style.fontSize = '';
  if (!matchMedia('(min-width: 900px)').matches) return;
  const css = parseFloat(getComputedStyle(t).fontSize);
  const range = document.createRange();
  range.selectNodeContents(t);
  const left = t.getBoundingClientRect().left;
  const width = Math.max(...Array.from(range.getClientRects()).map((r) => r.right)) - left;
  // The hovered word grows toward the right, so keep that room free as well
  const grow = ($('[data-scatter]')?.offsetWidth ?? 0) * (HERO_GROW - 1);
  const avail = innerWidth * 0.55 - HERO_GAP() - left - grow;
  if (width > avail) t.style.fontSize = `${Math.floor((css * avail) / width)}px`;
}

/** Arch clip for the hero window. `shrink` 0..1 collapses it toward the bottom for the intro. */
function archClip(shrink = 0) {
  const navH = parseFloat(getComputedStyle(root).getPropertyValue('--nav-h')) || 76;
  const w = innerWidth, h = innerHeight;
  const left = w * 0.55, right = w * 0.05;
  const top = navH + h * 0.03 + (h * 0.88 - navH) * shrink;
  const bottom = h * 0.05;
  const rad = (w - left - right) / 2;
  return `inset(${top}px ${right}px ${bottom}px ${left}px round ${rad}px ${rad}px 6px 6px)`;
}

function heroScroll() {
  const hero = $('[data-hero]');
  if (!hero || reduced) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const stage = $('[data-hero-stage]', hero)!;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: '+=110%', scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
    });
    tl.fromTo(stage, { clipPath: () => archClip(0) }, { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)', ease: 'power2.inOut', immediateRender: false }, 0)
      .to($('[data-hero-scale]', hero), { scale: 1, ease: 'none' }, 0)
      .to($('[data-hero-content]', hero), { yPercent: -18, opacity: 0, ease: 'power1.in' }, 0)
      // fromTo with an explicit start: prepareIntro() sets the aside to opacity 0 before this runs, and a plain .to()
      // would record that 0 as its start, so the photo would vanish on the first pixel of scroll
      .fromTo($('[data-hero-aside]', hero), { yPercent: 0, rotate: 0, opacity: 1 }, { yPercent: -160, rotate: 8, opacity: 0, ease: 'power1.in', immediateRender: false }, 0)
      .to($('[data-hero-caption]', hero), { opacity: 1, y: 0, pointerEvents: 'auto', duration: 0.3 }, 0.7);
    return () => {};
  });
}

/* Hero light-up: the hero starts dark; 1 s after the page is visible (loader gone) a flicker of warm light
   appears just above "Rooms" and spreads out until the whole hero is at full brightness. It is a plain CSS
   veil (a radial gradient), no WebGL. Reduced motion gets no dark start at all. */
function heroLight() {
  const hero = $('[data-hero]');
  const veil = $('[data-hero-veil]');
  if (!hero || !veil) return;
  if (reduced) { veil.remove(); return; }
  const title = $('[data-hero-title]', hero);
  const phone = matchMedia('(max-width: 899px)').matches;
  // Where the light starts: above the "m" of "Rooms" (end of the "s" on phones)
  let vx = innerWidth * 0.2, vy = innerHeight * 0.3, fs = 120;
  if (title) {
    fs = parseFloat(getComputedStyle(title).fontSize) || 120;
    const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const i = (n.textContent || '').indexOf('Rooms');
      if (i < 0) continue;
      const k = i + (phone ? 4 : 3);
      const range = document.createRange(); range.setStart(n, k); range.setEnd(n, k + 1);
      const rc = range.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      if (rc.width) { vx = (phone ? rc.right - fs * 0.05 : rc.left + rc.width / 2) - hr.left; vy = rc.top - hr.top - fs * 0.7; }
      break;
    }
  }
  const hr = hero.getBoundingClientRect();
  const reach = Math.hypot(Math.max(vx, hr.width - vx), Math.max(vy, hr.height - vy)) * 1.3;
  veil.style.setProperty('--vx', `${vx}px`);
  veil.style.setProperty('--vy', `${vy}px`);
  const o = { r: 0, w: 0 };
  const apply = () => { veil.style.setProperty('--vr', `${o.r}px`); veil.style.setProperty('--vw', String(o.w)); };
  apply();
  veil.classList.add('is-on'); // fades the dark in over 0.4 s
  const tl = gsap.timeline({ delay: 1, onUpdate: apply, onComplete: () => veil.remove() });
  // Ignition: a few stutters of warm light, then the spread
  const u = fs * 0.5;
  tl.to(o, { w: 0.75, r: u * 0.9, duration: 0.05 })
    .to(o, { w: 0.08, r: u * 0.3, duration: 0.06 })
    .to(o, { w: 0.95, r: u * 1.1, duration: 0.08 })
    .to(o, { w: 0.3, r: u * 0.5, duration: 0.07 })
    .to(o, { w: 0.6, r: u * 0.8, duration: 0.07 })
    .to(o, { w: 0.2, r: u * 0.4, duration: 0.07 })
    .to(o, { w: 1, r: u * 1.3, duration: 0.1 })
    .to(o, { r: reach, duration: 2.4, ease: 'power3.out' }, 0.3)
    .to(veil, { opacity: 0, duration: 0.6, ease: 'power1.in' }, 2.1);
}

/* Manifesto: words fill in with scroll */
function manifesto() {
  const el = $('[data-words]');
  if (!el) return;
  const words = (el.textContent || '').trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  // Keep the highlighted phrases (<strong class="hl">): each of their words gets the highlight too
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const parts: { t: string; hl: boolean }[] = [];
  let spaced = true; // did the previous node end with a space?
  el.childNodes.forEach((n) => {
    const hl = n instanceof HTMLElement && n.classList.contains('hl');
    const text = n.textContent || '';
    text.trim().split(/\s+/).filter(Boolean).forEach((w, i) => {
      // Punctuation that touches the previous node (a comma after a highlight) stays on the same word
      if (i === 0 && parts.length && !spaced && !/^\s/.test(text)) parts[parts.length - 1].t += w;
      else parts.push({ t: w, hl });
    });
    spaced = /\s$/.test(text);
  });
  el.innerHTML = parts.map((w) => `<span class="w${w.hl ? ' hl' : ''}" aria-hidden="true">${esc(w.t)}</span>`).join(' ');
  if (reduced) return;
  gsap.to($$('.w', el), {
    opacity: 1, stagger: 0.05, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
  });
}

/* Selected work: vertical scroll pans the track */
function workPan() {
  const section = $('[data-pan]');
  if (!section || reduced) return;
  const track = $('[data-pan-track]', section)!;
  const progress = $('[data-pan-progress]', section);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const distance = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: {
        trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (self) => {
          if (progress) gsap.set(progress, { scaleX: self.progress });
          skewTo(gsap.utils.clamp(-6, 6, self.getVelocity() / -400));
        },
      },
    });
    const cards = $$('[data-skew]', track);
    const skewTo = (v: number) => gsap.to(cards, { skewX: v, duration: 0.6, ease: 'power3.out', overwrite: true });
    ScrollTrigger.addEventListener('scrollEnd', () => skewTo(0));
    // Cards rise into place as they enter from the right
    cards.forEach((card) => {
      // Only the image rises, so the title below never drifts over the progress line
      const media = card.querySelector('.media') || card;
      gsap.fromTo(media, { y: 60, rotate: 1.5 }, {
        y: 0, rotate: 0, ease: 'power2.out',
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 105%', end: 'left 70%', scrub: true },
      });
    });
    return () => {};
  });
}

/* Services: hover or focus opens a panel */
function servicesAccordion() {
  const rows = $$('[data-svc-row]');
  if (!rows.length) return;
  rows.forEach((row) => {
    const btn = $<HTMLButtonElement>('.svc__trigger', row)!;
    btn.addEventListener('click', () => {
      const open = !row.classList.contains('is-open');
      rows.forEach((r) => {
        const on = r === row ? open : false;
        r.classList.toggle('is-open', on);
        $('.svc__trigger', r)!.setAttribute('aria-expanded', String(on));
      });
      setTimeout(() => ScrollTrigger.refresh(), 950);
    });
  });
}

/* Process: the rail fills with scroll and each stage lights up as it passes */
function processSteps() {
  const sec = $('[data-steps]');
  if (!sec) return;
  const fill = $('[data-steps-fill]', sec);
  const steps = $$('[data-step]', sec);
  if (reduced) {
    sec.classList.add('steps--static');
    steps.forEach((s) => s.classList.add('is-on'));
    fill?.style.setProperty('--fill', '1');
    return;
  }
  const list = $('.steps__list', sec)!;
  let last = '';
  ScrollTrigger.create({
    trigger: list, start: 'top 62%', end: 'bottom 62%',
    onUpdate: (self) => {
      const v = self.progress.toFixed(3);
      if (v !== last) { last = v; fill?.style.setProperty('--fill', v); }
    },
  });
  steps.forEach((step) => ScrollTrigger.create({
    trigger: step, start: 'top 64%', end: 'max',
    onToggle: (self) => step.classList.toggle('is-on', self.isActive),
  }));
}

/* History: pinned list; the year rolls and the photo swaps with scroll direction */
function years() {
  const sec = $('[data-years]');
  if (!sec) return;
  const items = $$('[data-year-item]', sec);
  const imgs = $$('[data-year-img]', sec);
  const odos = $$('[data-odo]', sec);
  const media = $('.years__media', sec);
  const pin = $('[data-years-pin]', sec)!;
  let current = -1;
  const show = (i: number) => {
    if (i === current) return;
    const dir = i > current ? 'down' : 'up';
    current = i;
    if (media) media.dataset.dir = dir;
    items.forEach((el, k) => el.classList.toggle('is-active', k === i));
    imgs.forEach((el, k) => { el.classList.toggle('is-active', k === i); el.classList.toggle('is-past', k < i); });
    const y = String(items[i].dataset.year).slice(2);
    odos.forEach((o, k) => {
      o.style.setProperty('--d', y[k]);
      const digit = o.children[+y[k]] as HTMLElement | undefined;
      if (digit) o.style.width = `${digit.offsetWidth}px`;
    });
  };
  show(0);
  const desktop = matchMedia('(min-width: 900px)').matches;
  if (reduced || !desktop) {
    if (!desktop) sec.classList.add('years--static');
    items.forEach((el, i) => ScrollTrigger.create({ trigger: el, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => { if (s.isActive) show(i); } }));
    return;
  }
  ScrollTrigger.create({
    trigger: pin, pin, start: () => `top top+=${Math.max(0, (innerHeight - pin.offsetHeight) / 2)}`,
    end: () => `+=${items.length * innerHeight * 0.45}`, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: (self) => show(Math.min(items.length - 1, Math.floor(self.progress * items.length))),
  });
  items.forEach((el, i) => $('a', el)?.addEventListener('focus', () => show(i)));
}

/* Before and after: tabs switch houses; the new pair opens from the bottom */
function beforeAfterTabs() {
  const sec = $('[data-bas]');
  if (!sec) return;
  const tabs = $$<HTMLButtonElement>('[data-bas-tab]', sec);
  const panels = $$('[data-bas-panel]', sec);
  const tabRow = $('.bas__tabs', sec);
  const select = (i: number, focus = false) => {
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== i; });
    if (focus) tabs[i].focus({ preventScroll: true });
    if (tabRow && tabRow.scrollWidth > tabRow.clientWidth) {
      const t = tabs[i];
      const left = t.offsetLeft - (tabRow.clientWidth - t.offsetWidth) / 2;
      tabRow.scrollTo({ left, behavior: reduced ? 'auto' : 'smooth' });
    }
    const ba = $('[data-ba]', panels[i]);
    if (!ba || reduced) return;
    gsap.fromTo(ba, { clipPath: 'inset(0% 0% 100% 0% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 6px)', duration: 1.1, ease: 'expo.inOut' });
    gsap.fromTo($$('.media__inner', ba), { scale: 1.18 }, { scale: 1, duration: 1.6, ease: EASE });
    const o = { v: 82 };
    gsap.to(o, { v: 50, duration: 1.6, ease: 'expo.inOut', delay: 0.2, onUpdate: () => (ba as any)._setPos?.(o.v) });
    gsap.fromTo($$('.bas__notes > *', panels[i]), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE, stagger: 0.07, delay: 0.25 });
  };
  const orient = () => tabRow?.setAttribute('aria-orientation', matchMedia('(min-width: 900px)').matches ? 'vertical' : 'horizontal');
  orient(); addEventListener('resize', orient);
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
    });
  });
}

/* Styles: the preview swaps as the pointer or focus moves down the list */
function stylesList() {
  const sec = $('[data-styles]');
  if (!sec) return;
  const rows = $$('[data-style-row]', sec);
  const cards = $$('[data-style-card]', sec);
  let current = 0;
  const show = (i: number) => {
    if (i === current) return;
    const leaving = cards[current];
    leaving.classList.replace('is-active', 'is-leaving');
    setTimeout(() => leaving.classList.toggle('is-leaving', false), 900);
    rows[current].classList.toggle('is-active', false);
    current = i;
    cards[i].classList.toggle('is-leaving', false);
    cards[i].classList.add('is-active');
    rows[i].classList.add('is-active');
  };
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', () => { if (finePointer) show(i); });
    r.addEventListener('focus', () => show(i));
  });
}

/* The studio at work: the inset photo opens to full bleed as it scrolls in */
function atWork() {
  const frame = $('[data-atwork-frame]');
  if (!frame || reduced || !matchMedia('(min-width: 900px)').matches) return;
  const inner = $('.media__inner', frame);
  const g = () => getComputedStyle(root).getPropertyValue('--gutter').trim() || '3rem';
  gsap.fromTo(frame, { clipPath: () => `inset(6% ${g()} 6% ${g()} round 6px)` }, {
    clipPath: 'inset(0% 0px 0% 0px round 0px)', ease: 'none',
    scrollTrigger: { trigger: frame, start: 'top 85%', end: 'top 15%', scrub: true, invalidateOnRefresh: true },
  });
  if (inner) gsap.fromTo(inner, { scale: 1.22, yPercent: -4 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* Questions: chips select an answer */
function askChips() {
  const sec = $('[data-ask]');
  if (!sec) return;
  const chips = $$<HTMLButtonElement>('[data-ask-chip]', sec);
  const panels = $$('[data-ask-panel]', sec);
  const select = (i: number, focus = false) => {
    chips.forEach((c, k) => { c.setAttribute('aria-selected', String(k === i)); c.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => { p.hidden = k !== i; });
    if (focus) chips[i].focus();
    if (!reduced) gsap.fromTo($$('p', panels[i]), { opacity: 0, y: 18, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: EASE, stagger: 0.06, clearProps: 'filter' });
  };
  chips.forEach((c, i) => {
    c.addEventListener('click', () => select(i));
    c.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (k) { e.preventDefault(); select((i + k + chips.length) % chips.length, true); }
    });
  });
}

/* Testimonials */
function quotes() {
  const wrap = $('[data-quotes]');
  if (!wrap) return;
  const items = $$('[data-quote]', wrap);
  const indexEl = $('[data-quote-index]', wrap);
  let i = 0;
  let timer = 0;
  const show = (n: number) => {
    const prev = items[i];
    i = (n + items.length) % items.length;
    const cur = items[i];
    if (indexEl) indexEl.textContent = String(i + 1);
    items.forEach((q) => q.setAttribute('aria-hidden', String(q !== cur)));
    if (reduced) { prev.classList.remove('is-active'); cur.classList.add('is-active'); return; }
    const pq = $('.quote__text', prev)!, cq = $('.quote__text', cur)!;
    const ps = splitLines(pq), cs = splitLines(cq);
    gsap.to(ps.lines, { yPercent: -115, duration: 0.7, ease: 'expo.in', stagger: 0.04, onComplete: () => prev.classList.remove('is-active') });
    gsap.to($('.quote__by', prev), { opacity: 0, duration: 0.4 });
    cur.classList.add('is-active');
    gsap.fromTo(cs.lines, { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: EASE, stagger: 0.07, delay: 0.55 });
    gsap.fromTo($('.quote__by', cur), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.9 });
  };
  const restart = () => { clearInterval(timer); if (!reduced) timer = window.setInterval(() => show(i + 1), 8000); };
  $('[data-quote-next]', wrap)?.addEventListener('click', () => { show(i + 1); restart(); });
  $('[data-quote-prev]', wrap)?.addEventListener('click', () => { show(i - 1); restart(); });
  ScrollTrigger.create({ trigger: wrap, start: 'top 80%', end: 'bottom top', onToggle: (s) => (s.isActive ? restart() : clearInterval(timer)) });
}

/* Closer and footer glows follow the pointer */
function glows() {
  const closer = $('[data-closer]');
  if (closer && finePointer) {
    closer.addEventListener('pointermove', (e) => {
      const r = closer.getBoundingClientRect();
      closer.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
      closer.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }
  const brand = $('[data-footer-brand]');
  const word = $('[data-glow-text]');
  if (brand && word && finePointer) {
    brand.addEventListener('pointermove', (e) => {
      const r = word.getBoundingClientRect();
      word.style.setProperty('--gx', `${e.clientX - r.left}px`);
      word.style.setProperty('--gy', `${e.clientY - r.top}px`);
    });
    brand.addEventListener('pointerleave', () => { word.style.setProperty('--gx', '-50%'); });
    word.style.setProperty('--gx', '-50%');
  }
  if (brand && !reduced) {
    const mark = $('.footer__mark', brand);
    const text = $('.footer__wordtext', brand);
    const tl = gsap.timeline({ scrollTrigger: { trigger: brand, start: 'top 95%', end: 'bottom bottom', scrub: 1 } });
    if (text) tl.fromTo(text, { yPercent: 40, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: 'none' }, 0);
    if (mark) {
      tl.fromTo($('.mark__sun', mark), { y: 12 }, { y: 0, ease: 'none' }, 0)
        .fromTo($('.mark__frame', mark), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none' }, 0);
    }
  }
  $('[data-to-top]')?.addEventListener('click', () => scrollTo(0));
  fitFooterWord();
  let t = 0;
  const refit = () => { clearTimeout(t); t = window.setTimeout(fitFooterWord, 80); };
  addEventListener('resize', refit);
  const row = $('.footer__word');
  if (row && 'ResizeObserver' in window) { let w = 0; new ResizeObserver(([e]) => { const nw = Math.round(e.contentRect.width); if (nw !== w) { w = nw; refit(); } }).observe(row); }
  (document as any).fonts?.addEventListener?.('loadingdone', refit);
  addEventListener('load', refit);
}

/** Size the footer wordmark so mark + word fill the content width exactly, at any width or zoom. */
function fitFooterWord() {
  const row = $('.footer__word');
  const word = $('.footer__wordtext');
  const mark = $('.footer__mark');
  if (!row || !word || !mark) return;
  const cs = getComputedStyle(row);
  const avail = row.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const gap = parseFloat(cs.columnGap) || 0;
  word.style.fontSize = '100px';
  const wordW = word.getBoundingClientRect().width;
  // The mark is sized relative to the word (about 0.62 of its font size)
  const size = Math.max(40, (avail - gap) / (wordW / 100 + 0.62) - 2);
  word.style.fontSize = `${size.toFixed(2)}px`;
  mark.style.width = `${(size * 0.62).toFixed(2)}px`;
  // Correct for rounding or a font that measures differently: shrink until the glyphs sit inside the row
  const range = document.createRange(); range.selectNodeContents(word);
  const right = Math.max(...Array.from(range.getClientRects()).map((r) => r.right), word.getBoundingClientRect().right);
  const inner = row.getBoundingClientRect().right - parseFloat(cs.paddingRight);
  const markLeft = mark.getBoundingClientRect().left, innerLeft = row.getBoundingClientRect().left + parseFloat(cs.paddingLeft);
  const over = Math.max(0, right - inner) + Math.max(0, innerLeft - markLeft);
  if (over > 0.5) {
    const k = (avail - over - 2) / avail;
    word.style.fontSize = `${(size * k).toFixed(2)}px`;
    mark.style.width = `${(size * k * 0.62).toFixed(2)}px`;
  }
}

/* --------------------------------------------------------------------------
   Forms: visual only. Validate, then show a confirmation.
   -------------------------------------------------------------------------- */
function forms() {
  $$('.seg').forEach((seg) => {
    const inputs = $$<HTMLInputElement>('input', seg);
    seg.style.setProperty('--seg-n', String(inputs.length));
    const sync = () => {
      const i = inputs.findIndex((x) => x.checked);
      seg.style.setProperty('--seg-i', String(Math.max(0, i)));
      seg.dispatchEvent(new CustomEvent('seg-change', { detail: inputs[i]?.value, bubbles: true }));
    };
    inputs.forEach((x) => x.addEventListener('change', sync));
    sync();
  });

  $$<HTMLFormElement>('[data-fake-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      $$<HTMLInputElement>('input[required], textarea[required], select[required]', form).forEach((input) => {
        if (input.closest('[hidden]')) return;
        const field = input.closest('.field');
        const err = field ? $('.field__error', field) : null;
        let msg = '';
        if (!input.value.trim()) msg = `Enter your ${(field?.querySelector('.field__label')?.textContent || 'details').toLowerCase()}.`;
        else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) msg = 'Enter an email address like name@example.com.';
        field?.classList.toggle('is-invalid', !!msg);
        if (err) err.textContent = msg;
        if (msg) { if (ok) input.focus(); ok = false; }
      });
      if (!ok) return;
      const success = $('.form-success', form);
      const body = $$('[data-form-body]', form);
      if (success) {
        body.forEach((b) => gsap.to(b, { opacity: 0, y: -10, duration: 0.4, onComplete: () => { b.hidden = true; } }));
        success.hidden = false;
        gsap.fromTo(success, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE, delay: body.length ? 0.4 : 0 });
      }
      form.reset();
      $$('.seg', form).forEach((s) => $$<HTMLInputElement>('input', s)[0]?.dispatchEvent(new Event('change')));
    });
    $$<HTMLInputElement>('input, textarea', form).forEach((input) => input.addEventListener('input', () => {
      const field = input.closest('.field');
      if (field?.classList.contains('is-invalid')) { field.classList.remove('is-invalid'); const err = $('.field__error', field); if (err) err.textContent = ''; }
    }));
  });

  // Contact: switch between homeowner and trade panels
  const cform = $('[data-contact-form]');
  if (cform) {
    cform.addEventListener('seg-change', (e) => {
      const v = (e as CustomEvent).detail;
      $$('[data-panel]', cform).forEach((p) => {
        const show = p.dataset.panel === v;
        if (show && p.hidden) { p.hidden = false; if (!reduced) gsap.fromTo(p, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: EASE }); }
        else if (!show) p.hidden = true;
      });
    });
    $$<HTMLInputElement>('[data-range]', cform).forEach((r) => {
      const out = $(`[data-range-out="${r.name}"]`, cform);
      const labels = (r.dataset.labels || '').split('|');
      const sync = () => {
        const pct = ((+r.value - +r.min) / (+r.max - +r.min)) * 100;
        r.style.setProperty('--fill', `${pct}%`);
        if (out) out.textContent = labels[+r.value] ?? r.value;
      };
      r.addEventListener('input', sync); sync();
    });
  }
}

/* FAQ: smooth expand and collapse */
function faq() {
  $$('[data-faq]').forEach((item) => {
    const btn = $('button', item)!;
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      setTimeout(() => ScrollTrigger.refresh(), 750);
    });
  });
}

/* --------------------------------------------------------------------------
   Work index: filter and view toggle, animated with Flip
   -------------------------------------------------------------------------- */
function workIndex() {
  const grid = $('[data-pgrid]');
  if (!grid) return;
  const cards = $$('[data-pcard]', grid);
  const filters = $$<HTMLButtonElement>('[data-filter]');
  const empty = $('[data-empty]');
  const pillHost = $('.filters');
  let pill = $('.filter__pill');
  if (!pill && pillHost) { pill = document.createElement('span'); pill.className = 'filter__pill'; }

  const apply = (value: string, animate = true) => {
    const state = Flip.getState([...cards, pill!].filter(Boolean));
    filters.forEach((f) => {
      const on = f.dataset.filter === value;
      f.classList.toggle('is-active', on);
      f.setAttribute('aria-pressed', String(on));
      if (on && pill) f.appendChild(pill);
    });
    let shown = 0;
    cards.forEach((c) => {
      const show = value === 'all' || c.dataset.category === value;
      c.classList.toggle('is-hidden', !show);
      if (show) shown++;
    });
    if (empty) empty.hidden = shown > 0;
    grid.classList.toggle('is-filtered', value !== 'all');
    if (animate && !reduced) {
      Flip.from(state, {
        duration: 0.9, ease: 'expo.inOut', absolute: true, nested: true, scale: false,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: EASE, delay: 0.2 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.5, ease: 'power2.in' }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    } else ScrollTrigger.refresh();
    const u = new URL(location.href);
    if (value === 'all') u.searchParams.delete('filter'); else u.searchParams.set('filter', value);
    history.replaceState(null, '', u);
  };
  filters.forEach((f) => f.addEventListener('click', () => apply(f.dataset.filter!)));
  const initial = new URLSearchParams(location.search).get('filter');
  apply(initial && filters.some((f) => f.dataset.filter === initial) ? initial : 'all', false);

  const viewBtns = $$<HTMLButtonElement>('[data-view]');
  viewBtns.forEach((b) => b.addEventListener('click', () => {
    const list = b.dataset.view === 'list';
    if (grid.classList.contains('is-list') === list) return;
    const state = Flip.getState(cards.map((c) => $('.pcard__title', c)!).filter(Boolean));
    grid.classList.toggle('is-list', list);
    viewBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    if (!reduced) {
      Flip.from(state, { duration: 0.9, ease: 'expo.inOut', scale: true });
      gsap.fromTo(cards, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.04 });
    }
    ScrollTrigger.refresh();
  }));
}

/* --------------------------------------------------------------------------
   Case study: hero parallax and before/after slider
   -------------------------------------------------------------------------- */
function caseStudy() {
  const hero = $('[data-cs-hero]');
  if (hero && !reduced) {
    const media = $('.cs-hero__media', hero);
    const content = $('.cs-hero__content', hero);
    if (root.classList.contains('is-expanded')) gsap.fromTo(media, { scale: 1.05 }, { scale: 1.05, duration: 0.01 });
    else gsap.fromTo(media, { scale: 1.25, clipPath: 'inset(12% 8% 12% 8% round 12px)' }, { scale: 1.05, clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 2, ease: 'expo.inOut', delay: 0.1 });
    gsap.to(media, { yPercent: 18, scale: 1.12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(content, { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: hero, start: '30% top', end: 'bottom top', scrub: true } });
  }
  $$('[data-ba]').forEach((ba) => {
    const range = $<HTMLInputElement>('input', ba)!;
    const set = (v: number) => { ba.style.setProperty('--pos', `${v}%`); range.value = String(v); };
    (ba as any)._setPos = set;
    let dragging = false;
    const fromEvent = (e: PointerEvent) => {
      const r = ba.getBoundingClientRect();
      set(gsap.utils.clamp(0, 100, ((e.clientX - r.left) / r.width) * 100));
    };
    ba.addEventListener('pointerdown', (e) => { dragging = true; ba.setPointerCapture(e.pointerId); fromEvent(e); });
    ba.addEventListener('pointermove', (e) => { if (dragging) fromEvent(e); });
    ba.addEventListener('pointerup', () => { dragging = false; });
    range.addEventListener('input', () => set(+range.value));
    if (!reduced) {
      const o = { v: 85 };
      ScrollTrigger.create({ trigger: ba, start: 'top 70%', once: true, onEnter: () => gsap.fromTo(o, { v: 85 }, { v: 50, duration: 1.8, ease: 'expo.inOut', onUpdate: () => set(o.v) }) });
    }
  });
}

/* Studio and services page extras */
function extras() {
  const hist = $('[data-history]');
  if (hist && !reduced) {
    const fill = $('[data-history-fill]', hist);
    const items = $$('[data-history-item]', hist);
    gsap.set(items, { opacity: 0.25 });
    if (fill) fill.style.setProperty('--fill', '0');
    ScrollTrigger.create({
      trigger: hist, start: 'top 70%', once: true,
      onEnter: () => {
        const o = { v: 0 };
        gsap.to(o, { v: 1, duration: 2.2, ease: 'power2.inOut', onUpdate: () => fill?.style.setProperty('--fill', o.v.toFixed(3)) });
        gsap.to(items, { opacity: 1, duration: 0.9, ease: EASE, stagger: 0.45 });
      },
    });
  }
  const tl = $('[data-timeline]');
  if (tl) {
    const fill = $('.timeline__fill', tl);
    const steps = $$('.tstep', tl);
    const vertical = matchMedia('(max-width: 1100px)').matches;
    if (fill) gsap.set(fill, { [vertical ? 'scaleY' : 'scaleX']: reduced ? 1 : 0, transformOrigin: vertical ? 'top' : 'left' });
    if (reduced) steps.forEach((s) => s.classList.add('is-on'));
    else ScrollTrigger.create({
      trigger: tl, start: 'top 75%', end: 'bottom 45%', scrub: true,
      onUpdate: (self) => {
        if (fill) gsap.set(fill, { [vertical ? 'scaleY' : 'scaleX']: self.progress });
        steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= i / steps.length));
      },
    });
  }
  const ring = $('[data-read-progress]');
  const article = $('[data-article]');
  if (ring && article) {
    const fg = $('.fg', ring);
    ScrollTrigger.create({ trigger: article, start: 'top 30%', end: 'bottom 70%', onUpdate: (s) => { if (fg) fg.style.strokeDashoffset = String(1 - s.progress); } });
  }
}

/* --------------------------------------------------------------------------
   Loader (first visit), curtain reveal (later pages), then page intro
   -------------------------------------------------------------------------- */
function runLoader(): Promise<void> {
  const loader = $('[data-loader]');
  const seen = root.classList.contains('is-seen');
  if (!loader || seen || reduced) {
    if (loader && !seen) loader.style.display = 'none';
    try { sessionStorage.setItem('dm-seen', '1'); } catch {}
    return Promise.resolve();
  }
  lenis?.stop();
  const mark = $('.loader__mark', loader)!;
  const count = $('[data-loader-count]', loader)!;
  const counter = { v: 0 };
  return new Promise((resolve) => {
    const fontsReady = (document as any).fonts?.ready ?? Promise.resolve();
    const tl = gsap.timeline({ paused: true });
    tl.set(mark, { opacity: 1 })
      .fromTo($('.mark__frame', mark), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, ease: 'power3.inOut' }, 0)
      .fromTo($('.mark__water', mark), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.out' }, 0.7)
      .fromTo($('.mark__sun', mark), { y: 14 }, { y: 0, duration: 1.2, ease: 'expo.out' }, 1.0)
      .fromTo($$('.mark__ray', mark), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.out', stagger: 0.08 }, 1.2)
      .fromTo($('.loader__word span', loader), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: EASE }, 1.1)
      .to(counter, { v: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(counter.v)); } }, 0);
    Promise.all([fontsReady, new Promise((r) => setTimeout(r, 50))]).then(() => tl.play());
    tl.eventCallback('onComplete', () => {
      const out = gsap.timeline({ onComplete: () => { loader.style.display = 'none'; lenis?.start(); try { sessionStorage.setItem('dm-seen', '1'); } catch {} } });
      out.to([$('.loader__center', loader), $('.loader__count', loader), $('.loader__place', loader)], { y: -60, opacity: 0, duration: 0.7, ease: 'expo.in', stagger: 0.04 })
        .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' }, 0.35)
        .add(() => resolve(), 0.85);
    });
  });
}

function runCurtain(): Promise<void> {
  const c = $('[data-curtain]');
  if (!c || !root.classList.contains('is-curtained')) return Promise.resolve();
  try { sessionStorage.removeItem('dm-curtain'); } catch {}
  return new Promise((resolve) => {
    gsap.set(c, { clipPath: 'inset(0% 0% 0% 0%)' });
    root.classList.remove('is-curtained');
    gsap.timeline({ delay: 0.1 })
      .to($('.mark', c), { y: -30, opacity: 0, duration: 0.5, ease: 'expo.in' })
      .to(c, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, 0.15)
      .add(() => resolve(), 0.5);
  });
}

function pageIntro() {
  if (reduced) return;
  $$('[data-intro-split]').forEach((el, i) => revealSplit(el, 0.05 + i * 0.1));
  const fades = $$('[data-intro-fade]');
  if (fades.length) gsap.fromTo(fades, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: EASE, stagger: 0.08, delay: 0.35 });
}

function prepareIntro() {
  if (reduced) return;
  $$('[data-hero-title], [data-intro-split]').forEach((el) => gsap.set(splitLines(el).lines, { yPercent: 110 }));
  gsap.set($$('[data-hero-fade], [data-intro-fade], [data-hero-aside]'), { opacity: 0 });
  const stage = $('[data-hero-stage]');
  if (stage) gsap.set(stage, { clipPath: matchMedia('(min-width: 900px)').matches ? archClip(1) : 'inset(100% 0% 0% 0%)' });
}


/* --------------------------------------------------------------------------
   Photos: load ahead of the scroll so nothing is blank when it arrives.
   Within three screens loads now; after the page settles, the rest queue in
   nearest first, three at a time. Save-Data and 2G only get the near part.
   -------------------------------------------------------------------------- */
function loadAhead() {
  const lazy = $$<HTMLImageElement>('img[loading="lazy"]');
  const settle = (img: HTMLImageElement) => new Promise<void>((res) => {
    const done = () => { img.classList.add('ok'); (img.decode ? img.decode() : Promise.resolve()).then(() => res(), () => res()); };
    if (img.complete) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', () => { img.classList.add('ok'); res(); }, { once: true }); }
  });
  $$<HTMLImageElement>('.media img').forEach((img) => { settle(img); });
  if (!lazy.length) return;
  const started = new WeakMap<HTMLImageElement, Promise<void>>();
  const fetchNow = (img: HTMLImageElement) => {
    if (!started.has(img)) { img.loading = 'eager'; started.set(img, settle(img)); }
    return started.get(img)!;
  };
  const near = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { near.unobserve(e.target); fetchNow(e.target as HTMLImageElement); }
  }), { rootMargin: '300% 0px' });
  lazy.forEach((img) => near.observe(img));
  const c = (navigator as any).connection || {};
  if (c.saveData || /2g/.test(c.effectiveType || '')) return;
  const idle = (f: () => void) => ((window as any).requestIdleCallback ? (window as any).requestIdleCallback(f, { timeout: 400 }) : setTimeout(f, 50));
  const go = () => {
    // Page positions are measured once; each pick then costs no layout and always starts from wherever the visitor is now
    const q = lazy.map((img) => { const r = img.getBoundingClientRect(); return { img, y: r.top + scrollY + r.height / 2 }; });
    const next = (): void => {
      if (!q.length) return;
      const mid = scrollY + innerHeight / 2;
      let best = 0;
      for (let i = 1; i < q.length; i++) if (Math.abs(q[i].y - mid) < Math.abs(q[best].y - mid)) best = i;
      const j = q.splice(best, 1)[0];
      fetchNow(j.img).then(next, next);
    };
    for (let k = 0; k < 3; k++) next();
  };
  if (document.readyState === 'complete') idle(go); else addEventListener('load', () => idle(go), { once: true });
}


/* --------------------------------------------------------------------------
   Gallery wall: drag the board (with inertia), tiles drift by depth under the
   pointer, the page turns dark while the wall is in view. Phones swipe natively.
   -------------------------------------------------------------------------- */
let wallDragged = false;
function wall() {
  const sec = $('[data-wall]');
  if (!sec) return;
  const view = $('[data-wall-view]', sec)!;
  const board = $('[data-wall-board]', sec)!;
  const tiles = $$<HTMLElement>('.wall__tile', board);
  ScrollTrigger.create({ trigger: sec, start: 'top 55%', end: 'bottom 45%', onToggle: (st) => document.body.classList.toggle('is-inverted', st.isActive) });
  const desktop = matchMedia('(min-width: 900px)').matches;
  if (!desktop) {
    if (!reduced) gsap.from(tiles, { opacity: 0, y: 24, duration: 0.9, ease: EASE, stagger: 0.05, scrollTrigger: { trigger: view, start: 'top 85%' } });
    return;
  }
  // Drag with momentum: pointer events, velocity from the last moves, eased glide after release
  let x = 0, y = 0, minX = 0, minY = 0;
  const bounds = () => { minX = Math.min(0, view.clientWidth - board.offsetWidth); minY = Math.min(0, view.clientHeight - board.offsetHeight); };
  bounds();
  x = minX / 2; y = minY / 2;
  const setX = gsap.quickSetter(board, 'x', 'px'), setY = gsap.quickSetter(board, 'y', 'px');
  setX(x); setY(y);
  addEventListener('resize', () => { bounds(); x = gsap.utils.clamp(minX, 0, x); y = gsap.utils.clamp(minY, 0, y); setX(x); setY(y); });
  let down = false, sx = 0, sy = 0, ox = 0, oy = 0, vx = 0, vy = 0, lx = 0, ly = 0, lt = 0;
  const glide = { x: 0, y: 0 };
  view.addEventListener('dragstart', (e) => e.preventDefault());
  view.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    down = true; wallDragged = false; sx = e.clientX; sy = e.clientY; ox = x; oy = y; vx = vy = 0; lx = sx; ly = sy; lt = performance.now();
    gsap.killTweensOf(glide);
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!wallDragged && Math.hypot(dx, dy) > 6) { wallDragged = true; view.setPointerCapture?.(e.pointerId); lenis?.stop(); }
    if (!wallDragged) return;
    const now = performance.now(), dt = Math.max(1, now - lt);
    vx = (e.clientX - lx) / dt; vy = (e.clientY - ly) / dt; lx = e.clientX; ly = e.clientY; lt = now;
    // rubber band past the edges
    const rb = (v: number, min: number) => (v > 0 ? v * 0.3 : v < min ? min + (v - min) * 0.3 : v);
    x = rb(ox + dx, minX); y = rb(oy + dy, minY);
    setX(x); setY(y);
  }, { passive: true });
  const release = () => {
    if (!down) return;
    down = false;
    lenis?.start();
    glide.x = x; glide.y = y;
    const tx = gsap.utils.clamp(minX, 0, x + vx * 320), ty = gsap.utils.clamp(minY, 0, y + vy * 320);
    gsap.to(glide, { x: tx, y: ty, duration: 1.1, ease: 'expo.out', onUpdate: () => { x = glide.x; y = glide.y; setX(x); setY(y); } });
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  view.addEventListener('click', (e) => { if (wallDragged) { e.preventDefault(); e.stopPropagation(); wallDragged = false; } }, true);
  // Keyboard: keep the focused tile in view
  tiles.forEach((t) => t.addEventListener('focus', () => {
    const vr = view.getBoundingClientRect(), r = t.getBoundingClientRect();
    const tx = gsap.utils.clamp(minX, 0, x + (vr.left + vr.width / 2) - (r.left + r.width / 2));
    const ty = gsap.utils.clamp(minY, 0, y + (vr.top + vr.height / 2) - (r.top + r.height / 2));
    view.scrollTop = 0; view.scrollLeft = 0;
    glide.x = x; glide.y = y;
    gsap.to(glide, { x: tx, y: ty, duration: 0.8, ease: 'expo.out', onUpdate: () => { x = glide.x; y = glide.y; setX(x); setY(y); } });
  }));
  if (reduced) return;
  gsap.from(tiles, { scale: 0.7, opacity: 0, duration: 1.2, ease: EASE, stagger: { each: 0.03, from: 'center' }, scrollTrigger: { trigger: view, start: 'top 75%' } });
  if (finePointer) {
    const movers = tiles.map((t) => ({ x: gsap.quickTo(t, 'x', { duration: 1.2, ease: 'power3.out' }), y: gsap.quickTo(t, 'y', { duration: 1.2, ease: 'power3.out' }), k: Number(t.dataset.depth) || 0.5 }));
    view.addEventListener('pointermove', (e) => {
      if (down) return;
      const r = view.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      movers.forEach((m) => { m.x(-nx * 40 * m.k); m.y(-ny * 30 * m.k); });
    });
    view.addEventListener('pointerleave', () => movers.forEach((m) => { m.x(0); m.y(0); }));
  }
}

/* --------------------------------------------------------------------------
   Opening a project: the photo you clicked grows to fill the screen and becomes
   the next page's header. Links without a photo use the curtain.
   -------------------------------------------------------------------------- */
const isProjectLink = (a: HTMLAnchorElement) => /\/work\/[^/]+\/?$/.test(a.pathname);
function expandInto(a: HTMLAnchorElement): boolean {
  if (reduced || !isProjectLink(a)) return false;
  const seen = (m: Element | null) => {
    if (!m) return false;
    const b = m.getBoundingClientRect();
    return b.width > 40 && b.height > 40 && b.bottom > 0 && b.top < innerHeight;
  };
  const media = [a.querySelector('.media'), a.dataset.media ? document.querySelector(a.dataset.media) : null, a.closest('li')?.querySelector('.media') ?? null]
    .find(seen) as HTMLElement | undefined;
  if (!media) return false;
  const r = media.getBoundingClientRect();
  const clone = media.cloneNode(true) as HTMLElement;
  clone.removeAttribute('data-reveal-media');
  clone.classList.add('media--flying');
  clone.classList.remove('drifts');
  Object.assign(clone.style, {
    position: 'fixed', left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`,
    margin: '0', zIndex: '105', aspectRatio: 'auto', transform: 'none', clipPath: 'none', filter: 'none',
    borderRadius: getComputedStyle(media).borderRadius,
  });
  const inner = clone.querySelector<HTMLElement>('.media__inner');
  if (inner) { inner.style.transform = 'none'; inner.style.inset = '0'; }
  clone.querySelector('.ph__label')?.remove();
  document.body.appendChild(clone);
  lenis?.stop();
  setMenu(false);
  try { sessionStorage.setItem('dm-expand', '1'); } catch {}
  const shade = document.createElement('div');
  shade.className = 'media--flying-shade';
  clone.appendChild(shade);
  gsap.timeline({ onComplete: () => { location.href = a.href; } })
    .to(clone, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 1, ease: 'expo.inOut' })
    .fromTo(inner, { scale: 1 }, { scale: 1.05, duration: 1, ease: 'expo.inOut' }, 0)
    .fromTo(shade, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.inOut' }, 0.2);
  return true;
}
addEventListener('pageshow', (e) => {
  if ((e as PageTransitionEvent).persisted) { $$('.media--flying').forEach((el) => el.remove()); lenis?.start(); }
});

/* --------------------------------------------------------------------------
   Lightbox for the room-by-room photos on project pages
   -------------------------------------------------------------------------- */
function lightbox() {
  const box = $('[data-lightbox-box]');
  const items = $$<HTMLButtonElement>('[data-lightbox]');
  if (!box || !items.length) return;
  const stage = $('[data-lightbox-stage]', box)!, cap = $('[data-lightbox-caption]', box)!, count = $('[data-lightbox-count]', box)!;
  let i = 0, opener: HTMLElement | null = null;
  const show = (k: number, dir = 0) => {
    i = (k + items.length) % items.length;
    const m = items[i].querySelector('.media')!.cloneNode(true) as HTMLElement;
    m.removeAttribute('data-reveal-media');
    m.style.clipPath = 'none';
    m.classList.remove('drifts');
    m.querySelector<HTMLElement>('.media__inner')?.style.setProperty('transform', 'none');
    stage.replaceChildren(m);
    cap.textContent = items[i].dataset.caption || '';
    count.textContent = `${i + 1} / ${items.length}`;
    if (!reduced) gsap.fromTo(m, { clipPath: dir < 0 ? 'inset(0% 0% 0% 100%)' : dir > 0 ? 'inset(0% 100% 0% 0%)' : 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
  };
  const open = (k: number) => {
    opener = document.activeElement as HTMLElement;
    box.hidden = false; lenis?.stop();
    show(k);
    if (!reduced) gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.4 });
    $<HTMLButtonElement>('[data-lightbox-close]', box)!.focus();
  };
  const close = () => { box.hidden = true; lenis?.start(); opener?.focus(); };
  items.forEach((b, k) => b.addEventListener('click', () => open(k)));
  $('[data-lightbox-close]', box)!.addEventListener('click', close);
  $('[data-lightbox-prev]', box)!.addEventListener('click', () => show(i - 1, -1));
  $('[data-lightbox-next]', box)!.addEventListener('click', () => show(i + 1, 1));
  box.addEventListener('click', (e) => { if (e.target === box || e.target === stage) close(); });
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(i + 1, 1);
    else if (e.key === 'ArrowLeft') show(i - 1, -1);
    else if (e.key === 'Tab') {
      const f = $$<HTMLElement>('button', box);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* --------------------------------------------------------------------------
   Section reveals after Halvard Studio: groups rise in turn, hairlines draw,
   quotes slide in word by word from the nearer edge
   -------------------------------------------------------------------------- */
function extraReveals() {
  if (reduced) return;
  $$('[data-fade-group]').forEach((g) => {
    gsap.from(g.children, { y: 40, opacity: 0, duration: 1.1, ease: EASE, stagger: 0.12, scrollTrigger: { trigger: g, start: 'top 85%' } });
  });
  $$('.hairline').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'expo.inOut', scrollTrigger: { trigger: el, start: 'top 92%' } });
  });
  const lowPower = (navigator.hardwareConcurrency || 8) <= 4;
  $$('[data-slide-words]').forEach((el) => {
    const words = (SplitText.create(el, { type: 'words', aria: 'auto' }) as unknown as { words: HTMLElement[] }).words;
    words.forEach((w) => { w.style.display = 'inline-block'; });
    const offsets = () => words.map((w) => {
      const r = w.getBoundingClientRect();
      const d = (r.left + r.width / 2 - innerWidth / 2) / (innerWidth / 2);
      return (d < 0 ? -1 : 1) * (60 + Math.abs(d) * 160);
    });
    let xs = offsets();
    gsap.set(words, { x: (i: number) => xs[i], opacity: 0 });
    ScrollTrigger.create({
      trigger: el, start: 'top 78%', once: true,
      onEnter: () => {
        gsap.set(words, { x: 0 }); xs = offsets();
        const blur = !lowPower && words.length < 40;
        gsap.fromTo(words, { x: (i: number) => xs[i], opacity: 0, filter: blur ? 'blur(6px)' : 'none' }, { x: 0, opacity: 1, filter: blur ? 'blur(0px)' : 'none', duration: 1.1, ease: EASE, stagger: 0.045, clearProps: 'filter,transform' });
      },
    });
  });
}


/* Material palette: swatches lean toward the pointer like cards, with a soft glare */
function swatchCards() {
  if (reduced || !finePointer) return;
  $$('.swatch').forEach((sw) => {
    const chip = $('.swatch__chip', sw);
    if (!chip) return;
    const rx = gsap.quickTo(chip, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const ry = gsap.quickTo(chip, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    const sc = gsap.quickTo(chip, 'scale', { duration: 0.9, ease: 'power3.out' });
    sw.addEventListener('pointermove', (e) => {
      const r = chip.getBoundingClientRect();
      const nx = gsap.utils.clamp(0, 1, (e.clientX - r.left) / r.width), ny = gsap.utils.clamp(0, 1, (e.clientY - r.top) / r.height);
      ry((nx - 0.5) * 18); rx(-(ny - 0.5) * 18); sc(1.03);
      chip.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`);
      chip.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`);
      chip.style.setProperty('--go', '1');
    });
    sw.addEventListener('pointerleave', () => { rx(0); ry(0); sc(1); chip.style.setProperty('--go', '0'); });
  });
}

async function boot() {
  try { sessionStorage.removeItem('dm-expand'); } catch {}
  // Photos fade in once loaded (the hero included, so it is ready under the loader)
  $$<HTMLImageElement>('.media img').forEach((img) => {
    const ok = () => img.classList.add('ok');
    if (img.complete) ok(); else { img.addEventListener('load', ok, { once: true }); img.addEventListener('error', ok, { once: true }); }
  });
  manifesto();
  servicesAccordion();
  beforeAfterTabs();
  stylesList();
  askChips();
  quotes();
  forms();
  faq();
  glows();
  workIndex();
  const fontsReady = (document as any).fonts?.ready ?? Promise.resolve();
  await fontsReady;
  fitFooterWord();
  fitHeroTitle();
  prepareIntro();
  setupReveals();
  typewriter();
  pills();
  photoDrift();
  liveLayers();
  pillPan();
  heroScroll();
  workPan();
  years();
  processSteps();
  atWork();
  caseStudy();
  extras();
  extraReveals();
  swatchCards();
  wall();
  lightbox();
  await runLoader();
  await runCurtain();
  heroIntro();
  heroLight();
  pageIntro();
  introPills();
  ScrollTrigger.refresh();
  loadAhead();
}

boot();
let fitTimer = 0;
addEventListener('resize', () => { clearTimeout(fitTimer); fitTimer = window.setTimeout(fitHeroTitle, 150); });
addEventListener('load', () => ScrollTrigger.refresh());

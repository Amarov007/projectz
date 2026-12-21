// Lightweight interactions inspired by reactbits.dev (FadeContent, SpotlightCard, ClickSpark, BlurText).
const REVEAL = '#work h2, #about .grid > *, #expertise h2, #expertise .grid > *, #pricing h2, #pricing .grid > *, #contact h2';
const SPOT = '#work article, #expertise .grid > *, #pricing .grid > *';
const SIGNAL = '#3DFF90';

export function initEffects(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cleanups: Array<() => void> = [];

  // Copy protection: blocks copy, cut, context menu and dragging outside form fields
  const block = (e: Event) => {
    const el = e.target instanceof Element ? e.target : (e.target as Node | null)?.parentElement;
    if (!el?.closest('input, textarea')) e.preventDefault();
  };
  ['copy', 'cut', 'contextmenu', 'dragstart'].forEach((type) => {
    document.addEventListener(type, block);
    cleanups.push(() => document.removeEventListener(type, block));
  });

  // Spotlight: follows the mouse or finger on cards
  const spot = (e: PointerEvent) => {
    const card = (e.target as Element).closest?.<HTMLElement>(SPOT);
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.dataset.spot = '';
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  document.addEventListener('pointermove', spot, { passive: true });
  document.addEventListener('pointerdown', spot, { passive: true });
  cleanups.push(() => {
    document.removeEventListener('pointermove', spot);
    document.removeEventListener('pointerdown', spot);
  });

  // Scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'fx-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const progress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  progress();
  window.addEventListener('scroll', progress, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('scroll', progress);
    bar.remove();
  });

  if (reduced || !('IntersectionObserver' in window)) return () => cleanups.forEach((c) => c());

  // Fade in on scroll
  const items = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).dataset.reveal = 'in';
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  items.forEach((el) => {
    el.dataset.reveal = 'wait';
    io.observe(el);
  });
  cleanups.push(() => {
    io.disconnect();
    items.forEach((el) => delete el.dataset.reveal);
  });

  // Click spark
  const canvas = document.createElement('canvas');
  canvas.className = 'fx-spark';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let sparks: Array<{ x: number; y: number; a: number; t: number }> = [];
  let frame = 0;
  const draw = (now: number) => {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sparks = sparks.filter((s) => now - s.t < 450);
    ctx.strokeStyle = SIGNAL;
    ctx.lineWidth = 2;
    sparks.forEach((s) => {
      const p = Math.max(0, (now - s.t) / 450);
      const eased = p * (2 - p);
      const from = eased * 22;
      const to = from + 10 * (1 - eased);
      ctx.beginPath();
      ctx.moveTo(s.x + Math.cos(s.a) * from, s.y + Math.sin(s.a) * from);
      ctx.lineTo(s.x + Math.cos(s.a) * to, s.y + Math.sin(s.a) * to);
      ctx.stroke();
    });
    frame = sparks.length ? requestAnimationFrame(draw) : 0;
  };
  const click = (e: MouseEvent) => {
    if (!e.clientX && !e.clientY) return; // keyboard activation
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    const t = performance.now();
    for (let i = 0; i < 8; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (Math.PI * 2 * i) / 8, t });
    if (!frame) frame = requestAnimationFrame(draw);
  };
  document.addEventListener('click', click, true);
  cleanups.push(() => {
    document.removeEventListener('click', click, true);
    cancelAnimationFrame(frame);
    canvas.remove();
  });

  return () => cleanups.forEach((c) => c());
}

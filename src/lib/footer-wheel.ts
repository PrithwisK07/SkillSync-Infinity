// @ts-nocheck
/* The big SKILLSYNC wordmark at the foot of every page.
   Ported 1:1 from the original site-footer.js: each letter becomes its own GPU layer, the word is
   written round the rim of one big wheel, scrolling turns the wheel and the rim opens out into the
   straight baseline over the last stretch of the page. */
export function initFooterWheel(foot: HTMLElement): () => void {
  const disposers: Array<() => void> = [];
  const box = foot.querySelector('#ftMark'), svg = box.querySelector('svg');
  const letters = [...svg.querySelectorAll('.ft-l')], W = +svg.dataset.w, H = +svg.dataset.h;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.max(0, Math.min(1, v));
  let shown = still ? 1 : 0, raf = 0, last = 0;

  /* Each letter becomes its own little SVG, lifted onto its own layer, so turning the wheel only moves
     layers on the GPU; the old way re-drew the whole word every frame, which is what made it stutter. */
  const VB_Y = -60, VB_H = 1826, SVGNS = 'http://www.w3.org/2000/svg';
  let cards = null, scale = 1;
  try {
    const boxes = letters.map(g => g.getBBox());
    if (boxes.every(b => b.width > 0)) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:relative;width:100%;aspect-ratio:' + (W / VB_H) + ';overflow:visible';
      cards = letters.map((g, i) => {
        const b = boxes[i], pad = 24, vx = b.x - pad, vw = b.width + pad * 2, c = +g.dataset.c;
        const el = document.createElementNS(SVGNS, 'svg');
        el.setAttribute('viewBox', `${vx} ${VB_Y} ${vw} ${VB_H}`);
        el.setAttribute('aria-hidden', 'true');
        el.style.cssText = `position:absolute;top:0;height:100%;left:${(vx / W * 100).toFixed(4)}%;width:${(vw / W * 100).toFixed(4)}%;overflow:visible;` +
          `transform-origin:${((c - vx) / vw * 100).toFixed(3)}% ${((H - VB_Y) / VB_H * 100).toFixed(3)}%;will-change:transform;backface-visibility:hidden`;
        el.appendChild(g.cloneNode(true));
        wrap.appendChild(el);
        return el;
      });
      svg.style.display = 'none';
      box.appendChild(wrap);
      const measure = () => { scale = (box.clientWidth || 1) / W; };
      measure(); addEventListener('resize', measure); disposers.push(() => removeEventListener('resize', measure));
    }
  } catch (_) { cards = null; }

  const target = () => {                      // 0 as the word's top edge appears, 1 at the very end of the page
    const top = box.getBoundingClientRect().top, span = foot.getBoundingClientRect().bottom - top;
    return still ? 1 : clamp((innerHeight - top) / Math.max(1, Math.min(span, innerHeight)));
  };
  /* The word is written round the rim of one big wheel.  Scrolling turns the wheel, carrying every letter
     along the same arc, and over the last stretch the rim opens out into the straight baseline. */
  function paint(){
    const turn = Math.pow(1 - shown, 1.6) * W * .78;                      // how far round the wheel still to go
    const f = clamp((shown - .3) / .7), flat = f * f * (3 - 2 * f);
    const k = (1 - flat) / (W * .56);                                     // curvature of the rim
    letters.forEach((g, i) => {
      const c = +g.dataset.c, s = c - W / 2 + turn, a = k * s;
      const x = k > 1e-7 ? W / 2 + Math.sin(a) / k : W / 2 + s;
      const y = k > 1e-7 ? H + (1 - Math.cos(a)) / k : H;
      const deg = a * 180 / Math.PI;
      if (cards) cards[i].style.transform = shown >= 1 ? '' : `translate3d(${((x - c) * scale).toFixed(2)}px,${((y - H) * scale).toFixed(2)}px,0) rotate(${deg.toFixed(3)}deg)`;
      else if (shown >= 1) g.removeAttribute('transform');
      else g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(2)}) translate(${-c} ${-H})`);
    });
  }
  function frame(now){
    const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
    const want = target();
    shown += (want - shown) * (1 - Math.exp(-dt * 10));                   // follows the scroll closely, with just enough ease to hide wheel steps
    if (Math.abs(want - shown) < .0015) shown = want;
    paint();
    if (shown === want) { raf = 0; last = 0; } else raf = requestAnimationFrame(frame);
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  disposers.push(() => { removeEventListener('scroll', ask); removeEventListener('resize', ask); cancelAnimationFrame(raf); });
  paint(); ask();
  return () => disposers.forEach((d) => d());
}

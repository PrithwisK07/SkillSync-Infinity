// @ts-nocheck
/* Footer wordmark: per-letter wheel animation. */

import { trackGlobalListeners } from "@/lib/dispose";

export function initFooter(): () => void {
  return trackGlobalListeners(() => {

  const foot = document.querySelector('#footer'), box = foot.querySelector('#ftMark'), svg = box.querySelector('svg');
  const letters = [...svg.querySelectorAll('.ft-l')], W = +svg.dataset.w, H = +svg.dataset.h;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.max(0, Math.min(1, v));
  let shown = still ? 1 : 0, raf = 0, last = 0;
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
    for (const g of letters) {
      const c = +g.dataset.c, s = c - W / 2 + turn, a = k * s;
      const x = k > 1e-7 ? W / 2 + Math.sin(a) / k : W / 2 + s;
      const y = k > 1e-7 ? H + (1 - Math.cos(a)) / k : H;
      if (shown >= 1) g.removeAttribute('transform');
      else g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(2)}) translate(${-c} ${-H})`);
    }
  }
  function frame(now){
    const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
    const want = target();
    shown += (want - shown) * (1 - Math.exp(-dt * 6));
    if (Math.abs(want - shown) < .002) shown = want;
    paint();
    if (shown === want) { raf = 0; last = 0; } else raf = requestAnimationFrame(frame);
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  paint(); ask();

  const form = foot.querySelector('#ftNews'), msg = form.querySelector('.ft-msg');
  form.addEventListener('submit', e => {
    if (form.getAttribute('action')) return;
    e.preventDefault();                       // nothing to send to yet, so say so rather than pretend
    msg.textContent = 'Sign-up isn\u2019t switched on yet. Email enquiry@skillsyncinfinity.com and we\u2019ll add you.';
  });
  });
}

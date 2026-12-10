// @ts-nocheck
/* Blog / courses / about layers: each page loads into its own iframe so the home page keeps its place. */

import { trackGlobalListeners } from "@/lib/dispose";

export function initLayers(): () => void {
  return trackGlobalListeners(() => {

  /* the blog and the course library are separate files; each is loaded into its own layer so this page keeps its place */
  const root = document.documentElement, burger = document.querySelector('#burger');
  const rest = () => document.querySelectorAll('#after,.track,#nav');
  const LAYERS = [
    { layer: '#blogLayer', frame: '#blogFrame', file: '/blog', trigger: '[data-blog]', attr: 'blog', open: 'blog:open', close: 'blog:close' },
    { layer: '#coursesLayer', frame: '#coursesFrame', file: '/courses', trigger: '[data-courses]', attr: 'courses', open: 'courses:open', close: 'courses:close' },
    { layer: '#aboutLayer', frame: '#aboutFrame', file: '/about', trigger: '[data-about]', attr: 'about', open: 'about:open', close: 'about:close' }
  ].map(cfg => {
    const layer = document.querySelector(cfg.layer), frame = document.querySelector(cfg.frame);
    let open = false, back = null;
    const load = hash => { if (!frame.getAttribute('src')) frame.src = cfg.file + (hash ? '#' + hash : ''); };
    const show = (v, hash = '') => {
      if (v === open) return;
      open = v; layer.classList.toggle('open', v); layer.inert = !v;
      root.classList.toggle('held', v); rest().forEach(el => el.inert = v);
      if (v) { load(hash); frame.contentWindow?.postMessage({ type: cfg.open, hash }, '*'); setTimeout(() => open && frame.focus(), 950); }
      else back?.focus({ preventScroll: true });
    };
    burger.addEventListener('click', () => load(''));
    document.addEventListener('click', e => {
      const link = e.target.closest(cfg.trigger);
      if (!link || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      if (root.classList.contains('locked')) return;
      const fromMenu = !!link.closest('.tn-menu');
      back = fromMenu ? burger : link;
      if (fromMenu) burger.click();                                  // the menu closes underneath
      show(true, link.dataset[cfg.attr] || '');
    });
    addEventListener('message', e => {
      if (e.source !== frame.contentWindow) return;
      if (e.data?.type === cfg.close) show(false);
      else if (e.data?.type === cfg.attr + ':hello') frame.contentWindow.postMessage({ type: open ? cfg.open : cfg.attr + ':idle' }, '*');   // a page that finished loading asks whether it is on show
    });
    document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches(cfg.trigger)) { e.preventDefault(); e.target.click(); } });
    addEventListener('keydown', e => { if (e.key === 'Escape' && open) show(false); });
    return { attr: cfg.attr, frame, show, warm: () => load('') };
  });
  /* a page inside one layer can send the visitor to another: close this one, then open that one */
  addEventListener('message', e => {
    if (e.data?.type !== 'nav:go') return;
    const from = LAYERS.find(l => l.frame.contentWindow === e.source);
    if (!from) return;
    const to = LAYERS.find(l => l.attr === e.data.to);
    from.show(false);
    if (to) setTimeout(() => to.show(true, e.data.hash || ''), 780);
  });
  /* once the home page has settled, load the blog and course pages quietly in their layers so opening one is instant */
  const settle = () => LAYERS.forEach((l, i) => setTimeout(l.warm, i * 600));
  const afterLoad = () => setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(settle, { timeout: 5000 }) : settle()), 1800);
  if (document.readyState === 'complete') afterLoad(); else addEventListener('load', afterLoad);
  });
}

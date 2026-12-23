// @ts-nocheck
/* Motion layer: headline words, pointer effects, card tilt, words band, header progress line.
   Shared by the Journal and Courses pages; ported 1:1 from the original inline script. */
import { trackGlobalListeners } from "@/lib/dispose";

/** A page drawn on the server says what it is and asks for the words band straight away; its headline is already on
 *  screen, so it is left alone. The engines' own pages leave both out. */
export function initMotion(page?: { courses: boolean }): () => void {
  return trackGlobalListeners(() => {

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const view = document.querySelector('#view'), root = document.documentElement;
  if (!view) return;
  root.classList.add('motion');
  const isCourses = page ? page.courses : /courses/i.test(document.title);
  const ROWS = isCourses
    ? [['Learn live', '<i>build real</i>', 'Get certified', '<i>grow fast</i>'], ['Weekend sprints', '<i>flagship programmes</i>', 'Live online', '<i>real projects</i>']]
    : [['Ideas worth', '<i>putting to work</i>', 'Careers', '<i>AI tools</i>'], ['Performance marketing', '<i>entrepreneurship</i>', 'Read it', '<i>use it</i>']];

  /* headline: split into words, then let them rise on the next frames (page open only) */
  function words(el) {
    const label = el.textContent.replace(/\s+/g, ' ').trim(); let n = 0;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(t => {
      const frag = document.createDocumentFragment();
      t.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) frag.append(' ');
        else { const w = document.createElement('span'), i = document.createElement('i'); w.className = 'w'; w.setAttribute('aria-hidden', 'true'); i.style.setProperty('--i', n++); i.textContent = p; w.append(i); frag.append(w); }
      });
      t.replaceWith(frag);
    });
    el.setAttribute('aria-label', label); el.classList.add('sw');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  }

  /* words band: after the hero, or at the end of any other page */
  const band = () => {
    const mk = (r, rev) => { const g = `<div class="mqg">${r.map(x => x.startsWith('<') ? x : `<span>${x}</span>`).join('')}</div>`; return `<div class="mqrow${rev ? ' rev' : ''}">${g}${g}</div>`; };
    const el = document.createElement('div'); el.className = 'mqband'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="mqrows">${mk(ROWS[0], false)}${mk(ROWS[1], true)}</div>`;
    bandIO.observe(el); return el;
  };
  const bandIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px' });

  if (page) view.append(band());
  let busy = !!page;
  new MutationObserver(() => {
    if (busy) return; busy = true;
    requestAnimationFrame(() => {
      busy = false;
      const h1 = view.querySelector('h1:not(.sw)');
      if (h1 && !h1.closest('.suggest')) words(h1);
      if (!view.querySelector('.mqband')) {
        const hero = view.querySelector('.hero');
        hero ? hero.after(band()) : view.append(band());
      }
    });
  }).observe(view, { childList: true });
  view.animate([{ opacity: .6 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });

  /* pointer: eased, shared by the shapes, the covers and the card tilt */
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const frame = () => {
    cx += (tx - cx) * .08; cy += (ty - cy) * .08;
    root.style.setProperty('--mx', cx.toFixed(3)); root.style.setProperty('--my', cy.toFixed(3));
    raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .002 ? requestAnimationFrame(frame) : 0;
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2;
    if (!raf) raf = requestAnimationFrame(frame);
    const card = e.target.closest?.('.cc,.post');
    document.querySelectorAll('.tilt').forEach(c => { if (c !== card) { c.classList.remove('tilt'); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } });
    if (card) {
      const r = card.getBoundingClientRect();
      card.classList.add('tilt');
      card.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 7).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 7).toFixed(2) + 'deg');
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => document.querySelectorAll('.tilt').forEach(c => { c.classList.remove('tilt'); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); }));

  /* scroll: progress line in the header only */
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      tick = false;
      const h = root.scrollHeight - root.clientHeight;
      root.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0);
      document.querySelector('.bar')?.classList.toggle('scrolled', scrollY > 8);
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  });
}

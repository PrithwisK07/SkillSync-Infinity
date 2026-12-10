// @ts-nocheck
/* Top navigation, menu and tone switching. */

import { trackGlobalListeners } from "@/lib/dispose";

export function initNav(): () => void {
  return trackGlobalListeners(() => {

  const $ = s => document.querySelector(s);
  const nav = $('#nav'), menu = $('#menu'), burger = $('#burger'), root = document.documentElement;
  const items = [...nav.children];
  let open = false, timer = 0, lastY = scrollY, toneTimer = 0;

  /* each of the three header items takes its colour from whatever is behind it */
  const toneAt = (x, y) => {
    for (const el of document.elementsFromPoint(x, y)) {
      if (el.closest('.topnav,.tn-menu,.loader,.dk-panel,.dk-shade')) continue;
      const zone = el.closest('[data-tone]');
      if (!zone) continue;
      if (el.closest('#svcPin') && !el.closest('#svcPage') && $('.svc-wash').classList.contains('full')) return 'light';
      return zone.dataset.tone;
    }
    return 'light';
  };
  const paint = () => {
    toneTimer = 0;
    if (open || nav.classList.contains('away')) return;
    items.forEach(el => {
      const b = el.getBoundingClientRect();
      el.dataset.ink = toneAt(b.left + b.width / 2, b.top + b.height / 2) === 'dark' ? 'light' : 'dark';
    });
  };
  const repaint = () => { if (!toneTimer) toneTimer = setTimeout(paint, 90); };

  /* out of the way while you read downwards, back as soon as you scroll up */
  addEventListener('scroll', () => {
    const y = scrollY, dy = y - lastY;
    if (Math.abs(dy) > 3 || y < 60) {
      if (!open) {
        const hide = y > 120 && dy > 0 && !nav.querySelector(':focus-visible');
        nav.classList.toggle('away', hide);
      }
      lastY = y;
    }
    repaint(); setTimeout(repaint, 560);
  }, { passive: true });
  setInterval(repaint, 600);                     // some backgrounds change without any scrolling
  addEventListener('resize', repaint);
  nav.addEventListener('focusin', () => nav.classList.remove('away'));

  function set(v){
    if (v === open) return;
    open = v; clearTimeout(timer);
    if (!v && menu.contains(document.activeElement)) burger.focus({ preventScroll: true });
    nav.classList.remove('away');
    [nav, menu].forEach(el => { el.classList.toggle('open', v); el.classList.toggle('leaving', !v); });
    burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    menu.inert = !v;
    root.classList.toggle('held', v);
    document.querySelectorAll('#after,.track').forEach(el => el.inert = v);
    if (!v) timer = setTimeout(() => { nav.classList.remove('leaving'); menu.classList.remove('leaving'); paint(); }, 1130);
  }
  burger.addEventListener('click', () => { if (!root.classList.contains('locked')) set(!open); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && open) { set(false); burger.focus({ preventScroll: true }); } });
  menu.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  menu.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

  /* where each link lands */
  const top = el => el.getBoundingClientRect().top + scrollY;
  const row = n => top(document.querySelectorAll('.svc-row')[n]) - innerHeight * .35;
  const places = {
    top: () => 0,
    courses: () => window.discLibrary.formedY(),
    services: () => top($('#services')) + $('#svcPanel').offsetTop,
    sprints: () => row(3),
    agency: () => row(4),
    community: () => top($('#services')) - (innerWidth < 761 ? 76 : 0),
    why: () => top($('.why')),
    team: () => window.teamStage.firstY()
  };
  document.addEventListener('click', e => {
    const link = e.target.closest('.topnav [data-go], .tn-menu [data-go]');
    if (!link) return;
    e.preventDefault();
    if (root.classList.contains('locked')) return;      // intro still playing
    set(false);                                          // jump underneath the sheets, then they lift
    const y = places[link.dataset.go]();
    lastY = y;                                           // a jump is not reading downwards: keep the header
    if (window.smoother) smoother.scrollTo(y, { immediate: true, force: true });
    else scrollTo({ top: y, behavior: 'instant' });
  });
  repaint();
  });
}

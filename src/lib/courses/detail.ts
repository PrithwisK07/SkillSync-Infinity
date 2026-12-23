// @ts-nocheck
/* Behaviour of one course's view: the price column that stays in sight, "Expand all" and the brochure popup.
   Used by the /courses engine and by the separate course pages. */
import { openBrochure } from "./brochure";

export function wireDetail(view) {
  const side = view.querySelector('.buy');   // keeps the price column in view while the left side scrolls; a tall column stops with its bottom edge visible
  const fit = () => { if (side && side.isConnected) side.style.top = Math.min(84, innerHeight - side.offsetHeight - 24) + 'px'; };
  fit(); addEventListener('resize', fit); setTimeout(fit, 600);
  const t = document.getElementById('toggle');
  if (t) t.onclick = () => {
    const all = [...view.querySelectorAll('details.mod')], open = all.some(d => !d.open);
    all.forEach(d => d.open = open); t.textContent = open ? 'Collapse all' : 'Expand all';
  };
}

export function listenForBrochures(whatsapp) {
  addEventListener('click', e => {
    const b = e.target.closest?.('[data-brochure]');
    if (b) openBrochure({ title: b.dataset.brochure, link: b.dataset.link || '', whatsapp });
  });
}

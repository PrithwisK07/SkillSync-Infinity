// @ts-nocheck
/* Community map: tick ring grows round the map and jumps to the next city. */

import { trackGlobalListeners } from "@/lib/dispose";

export function initGlobe(): () => void {
  return trackGlobalListeners(() => {

  /* tick ring grows round the map; each full circle jumps to the next city */
  const CITIES = [["Delhi", -74.3, -95.2, 17], ["Maharashtra", -78.6, 44.0, 2.3], ["Karnataka", -84.3, 97.9, 2.57], ["West Bengal", 67.2, -35.0, 3.11], ["Telangana", -45.7, 57.4, 4.33], ["Rajasthan", -116.7, -66.7, 2.16], ["Tamil Nadu", -58.7, 157.4, 3.21], ["Assam", 133.1, -58.8, 3.0], ["Gujarat", -150.8, -7.0, 2.99], ["Jammu and Kashmir", -100.8, -167.2, 5.62]], LAP = 5200;            // ms per circle
  const $ = s => document.querySelector(s), lines = [...document.querySelectorAll('#ring line')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let city = 0, start = null, seen = false, raf = 0, flight = 0, lit = null;
  const view = { x: CITIES[0][1], y: CITIES[0][2], z: CITIES[0][3] };
  const put = () => $('#mapMove').setAttribute('transform', `scale(${view.z}) translate(${-view.x} ${-view.y})`);
  const light = name => {
    lit?.classList.remove('on');
    lit = document.querySelector(`#mapMove path[data-s="${name}"]`);
    lit.classList.add('on'); lit.parentNode.appendChild(lit);          // drawn last, so its border sits on top
    $('#cityName').textContent = name;
  };
  /* pull back to the whole country, travel, dive into the next state */
  function jump(i, animate){
    const [name, x, y, z] = CITIES[i], from = { ...view }, t0 = performance.now(), D = 1800;
    cancelAnimationFrame(flight);
    if (!animate || still) { light(name); Object.assign(view, { x, y, z }); put(); return; }
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let switched = false;
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / D)), m = ease(Math.min(1, Math.max(0, (t - .2) / .6)));
      const out = Math.pow(Math.sin(Math.PI * t), .6);
      if (!switched && t > .4) { light(name); switched = true; }
      view.x = (from.x + (x - from.x) * m) * (1 - out); view.y = (from.y + (y - from.y) * m) * (1 - out);
      view.z = Math.exp((Math.log(from.z) * (1 - m) + Math.log(z) * m) * (1 - out));
      put();
      if (t < 1) flight = requestAnimationFrame(step);
    };
    flight = requestAnimationFrame(step);
  }
  const drawn = lines.map((l, i) => {                    // place each tick once, then only touch the ones that change
    const a = i / lines.length * Math.PI * 2;
    l.dataset.x = Math.sin(a); l.dataset.y = -Math.cos(a);
    l.setAttribute('x1', (l.dataset.x * 222).toFixed(1)); l.setAttribute('y1', (l.dataset.y * 222).toFixed(1));
    return -1;
  });
  function ring(p){
    const head = p * lines.length;
    lines.forEach((l, i) => {
      const g = Math.round(Math.min(1, Math.max(0, head - i)) * 8) / 8;
      if (g === drawn[i]) return;
      drawn[i] = g;
      const r1 = 227 + 17 * g;
      l.setAttribute('x2', (l.dataset.x * r1).toFixed(1)); l.setAttribute('y2', (l.dataset.y * r1).toFixed(1));
      l.style.opacity = .2 + .8 * g;
    });
  }
  let prev = 0;
  const turning = $('#svcPage');
  function frame(now){
    if (turning?.dataset.zoom && start !== null) start += now - (prev || now);   // hold still while the page is turned over
    prev = now;
    start ??= now;
    let p = (now - start) / LAP;
    if (p >= 1) { city = (city + 1) % CITIES.length; jump(city, true); start = now; p = 0; }
    ring(p);
    raf = seen ? requestAnimationFrame(frame) : 0;
  }
  jump(0, false); ring(still ? 1 : 0);
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting && !still;
    if (seen && !raf) { start = null; raf = requestAnimationFrame(frame); }
  }).observe($('#globe'));

  /* testimonials on the four sides of a cube: down rolls it upwards, up rolls it back */
  const quotes = [...document.querySelectorAll('.quote')], dashes = $('#dashes'), cube = $('#cube'), wrap = $('#cubewrap');
  let at = 0;                                          // counts on without wrapping, so the cube keeps turning the same way
  const show = i => {
    at = i;
    const front = ((at % quotes.length) + quotes.length) % quotes.length;
    cube.style.setProperty('--turn', `${at * 90}deg`);
    quotes.forEach((q, n) => { q.classList.toggle('on', n === front); q.setAttribute('aria-hidden', n !== front); });
    [...dashes.children].forEach((d, n) => d.setAttribute('aria-current', n === front));
  };
  new ResizeObserver(() => wrap.style.setProperty('--h', `${wrap.clientHeight}px`)).observe(wrap);
  quotes.forEach((q, n) => {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `Testimonial ${n + 1}`);
    b.onclick = () => {                                // take the shorter way round
      const front = ((at % 4) + 4) % 4, step = ((n - front + 5) % 4) - 1;
      show(at + step);
    };
    dashes.appendChild(b);
  });
  $('#next').onclick = () => show(at + 1);
  $('#prev').onclick = () => show(at - 1);
  show(0);
  });
}

// @ts-nocheck
/* Course library: a ring of discs that loads into the drive, with the info panel. */
import { DISC_COURSES } from "@/data/disc-courses";
import { trackGlobalListeners } from "@/lib/dispose";

export function initDiscs(): () => void {
  const COURSES = DISC_COURSES.map((c) => ({ ...c }));
  return trackGlobalListeners(() => {

  const $ = s => document.querySelector(s);
  const sec = $('#discs'), pin = $('#dkPin'), drive = $('#dkDrive'), tray = $('#dkTray'), seat = $('#dkSeat'), tip = $('#dkTip');
  const panel = $('#dkPanel'), shade = $('#dkShade'), info = $('#dkInfo'), demo = $('#dkDemo'), x = $('#dkX');
  const cds = [...pin.querySelectorAll('.dk-cd')], root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = cds.length, clamp = v => Math.max(0, Math.min(1, v)), mix = (a, b, t) => a + (b - a) * t;
  const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, outCubic = t => 1 - Math.pow(1 - t, 3);
  const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));
  const tween = (ms, fn) => new Promise(done => {
    if (still) { fn(1); return done(); }
    const t0 = performance.now();
    const step = now => { const t = clamp((now - t0) / ms); fn(inOut(t)); t < 1 ? requestAnimationFrame(step) : done(); };
    requestAnimationFrame(step);
  });

  let W, H, D, rx, ry, cx, cy, seatX, seatY, seatD;
  let theta = 0, speed = 0, p = 0, shown = 0, last = 0, lastP = 0, raf = 0, near = false, hover = false;
  let state = 'ring', chosen = -1;
  const pos = cds.map(() => ({ x: 0, y: 0, s: 1, r: 0, o: 0 }));

  function size(){
    W = pin.clientWidth; H = pin.clientHeight;
    const tall = H > W;
    D = Math.round(tall ? Math.max(94, Math.min(W * .275, 205)) : Math.max(110, Math.min(H * .235, W * .16, 225)));
    cx = W / 2; cy = H / 2 + (tall ? 4 : 14);
    if (tall) { rx = W / 2 - D / 2 - 8; ry = Math.min(H * .5 - D / 2 - 88, rx * 2); }      // a taller oval on a phone
    else rx = ry = Math.min(H / 2 - D / 2 - 28, W / 2 - D / 2 - 12);                       // a true circle
    const dw = Math.round(Math.min((rx - D / 2) * (tall ? 1.9 : 1.25), (ry - D / 2) * (tall ? 1.45 : 1.25), 340));
    drive.style.width = `${dw}px`;
    const slotW = dw * .88, caseH = dw * .3, trayH = slotW * 272 / 264, total = caseH + trayH;
    const left = cx - dw / 2, top = cy - total / 2;
    drive.style.transform = `translate(${left}px,${top}px)`;
    seatD = slotW * .841; seatX = cx; seatY = top + caseH - 2 + trayH * (126 / 272);
    tip.style.transform = `translate(${cx}px,${tall ? top - 36 : top + total + 12}px) translateX(-50%)`;
    cds.forEach(c => { c.style.width = c.style.height = `${D}px`; });
    const heads = [...pin.querySelectorAll('.dk-head')], gap = cx - rx - D / 2 - W * .032 - 22;
    heads.forEach(h => { h.style.display = ''; h.style.fontSize = '100px'; });
    const wide = Math.max(...heads.flatMap(h => [...h.querySelectorAll('span')].map(s => s.offsetWidth))) || 300;
    const fs = tall ? 0 : Math.min(gap / wide * 100, H * .115);
    heads.forEach(h => { h.style.fontSize = `${fs}px`; h.style.display = fs < 38 ? 'none' : ''; });
    draw();
  }

  /* where disc i belongs right now. Each one is lobbed in from the bottom corner on its own side, along a
     single arc to its place. Places: 0-2 down the right-hand side, 3-5 up the left; the top pair lands first. */
  const STEP = Math.PI * 2 / N, RANK = [0, 2, 4, 5, 3, 1], STAG = .09, SPAN = .3, FULL = (N - 1) * STAG + SPAN;
  const formed = () => still || shown >= FULL - .005;
  const arc = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;
  function slot(i){
    const k = ((i + Math.round(theta / STEP)) % N + N) % N, side = k < 3 ? 1 : -1;
    const t = still ? 1 : clamp((shown - RANK[k] * STAG) / SPAN), e = outCubic(t);
    const a = -Math.PI / 3 + i * STEP + theta;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    return { x: arc(cx + side * (W / 2 + D), cx + side * (rx + D * (H > W ? .9 : 1.7)), x, e),
             y: arc(cy + H * .52, y - H * .2, y, e),
             s: 1 + (1 - e) * .35, r: COURSES[i].tilt + Math.sin(theta + i) * 6 + side * (1 - e) * 140, o: clamp(t * 5) };
  }
  const place = (i, v) => {
    Object.assign(pos[i], v);
    cds[i].style.transform = `translate3d(${(v.x - D / 2).toFixed(1)}px,${(v.y - D / 2).toFixed(1)}px,0) rotate(${v.r.toFixed(2)}deg) scale(${v.s.toFixed(4)})`;
    cds[i].style.opacity = v.o;
    cds[i].style.pointerEvents = v.o > .6 ? '' : 'none';
  };
  function draw(){ cds.forEach((c, i) => { if (i !== chosen) place(i, slot(i)); }); }

  /* screen heights scrolled since this chapter stuck (underneath the services page) */
  const scrolled = () => -sec.getBoundingClientRect().top / pin.clientHeight;
  const progress = () => clamp((scrolled() - .45) / 2.1);
  const folded = () => still ? 0 : clamp(scrolled() - 2.6);
  const body = $('#dkBody'), svc = $('#services'), page = $('#svcPanel');
  let shut = 0;
  function fold(){
    const c = folded();
    if (c !== shut) {
      shut = c;
      pin.classList.toggle('folding', c > 0 && c < 1);
      pin.style.visibility = c >= 1 ? 'hidden' : '';
      sec.dataset.tone = 'light';
      body.style.translate = c > 0 ? `0 ${(-c * 16).toFixed(2)}vh` : '';
      body.style.opacity = c > .45 ? (1 - clamp((c - .45) / .35)).toFixed(3) : '';   // only the shape is left at the end
      if (c > 0 && c < 1) {
        const S = Math.hypot(W, H) * 1.75 * Math.pow(1 - c, 1.35), at = `${W / 2 - S / 2}px ${H * (.5 - .1 * c) - S / 2}px`;
        for (const k of ['-webkit-mask', 'mask']) { pin.style.setProperty(`${k}-size`, `${S}px ${S}px`); pin.style.setProperty(`${k}-position`, at); }
      }
    }
  }
  /* the services page tips and shrinks a little as its end rises off this chapter */
  function lift(){
    if (still) return;
    const vh = pin.clientHeight, end = svc.getBoundingClientRect().bottom;
    const t = end > 0 && end < vh ? clamp((vh - end) / (vh * .6)) : end <= 0 ? 1 : 0;
    page.classList.toggle('lifting', t > 0);
    page.style.transformOrigin = t > 0 ? `50% calc(100% - ${Math.round(vh / 2)}px)` : '';
    page.style.rotate = t > 0 ? `${(-4 * t).toFixed(3)}deg` : '';
    page.style.scale = t > 0 ? (1 - .07 * t).toFixed(4) : '';
  }
  addEventListener('scroll', () => { lift(); fold(); }, { passive: true });
  function frame(now){
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    p = progress();
    shown += (p - shown) * (1 - Math.pow(.82, dt * 60));
    fold();
    // nothing circles until every disc has landed; after that, scrolling pushes the ring round faster
    const push = dt ? Math.min(2.4, Math.abs(p - lastP) / dt * 7) : 0; lastP = p;
    const want = state === 'ring' && !hover && !still && formed() && !folded() ? .16 + push : 0;
    if (folded()) speed = 0;                                  // hold still while the shape closes
    speed += (want - speed) * (1 - Math.pow(.9, dt * 60));
    if (state === 'ring' && !formed()) {                      // arriving or leaving: hold the ring still and square
      speed = 0;
      theta += (Math.round(theta / STEP) * STEP - theta) * (1 - Math.pow(.88, dt * 60));
    }
    if (state !== 'open') { theta += speed * dt; draw(); }
    raf = near && !still ? requestAnimationFrame(frame) : 0;
  }
  new IntersectionObserver(([e]) => {
    near = e.isIntersecting;
    if (near && !raf) { last = 0; lastP = progress(); raf = requestAnimationFrame(frame); }
  }, { rootMargin: '25% 0px' }).observe(sec);

  /* the scroll position at which every disc has arrived */
  const formedY = () => sec.getBoundingClientRect().top + scrollY + (still ? 0 : pin.clientHeight * 2.2);
  const goto = y => window.smoother ? smoother.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' });

  function fill(c){
    let n = 0;
    const s = html => html.replace(/^<(\w+)/, (m, tag) => `<${tag} style="--n:${n++}"`);
    info.innerHTML = s(`<p class="dk-kicker">${c.kicker}</p>`) + s(`<h3 id="dkName">${c.name}</h3>`)
      + s(`<dl>${c.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`)
      + (c.learn.length ? s('<h4>What you work on</h4>') + s(`<ul>${c.learn.map(l => `<li>${l}</li>`).join('')}</ul>`)
                        : s('<p class="dk-plain">The syllabus is on the course page, or ask on a counselling call.</p>'))
      + s(`<div class="dk-go"><a href="https://skillsyncinfinity.com/contact#enquire" target="_blank" rel="noopener">Book free counselling</a><a role="button" tabindex="0" data-courses="${c.slug}">Open course page</a><small>The call is free and takes 15 minutes.</small></div>`);
    demo.innerHTML = c.video
      ? `<div class="dk-screen"><video src="${c.video}" controls playsinline preload="metadata"></video></div><p><strong>${c.name}</strong> demo</p>`
      : `<div class="dk-screen" role="img" aria-label="Demo video placeholder">${cds[chosen].innerHTML}<span class="dk-play"></span></div><p><strong>Demo video coming soon.</strong><br>This space is ready for the ${c.name.replace('&', '&amp;')} walkthrough.</p>`;
    info.scrollTop = 0; $('#dkScroll').scrollTop = 0;
  }
  const hold = v => {
    root.classList.toggle('held', v);
    document.querySelectorAll('#after,.track,#nav').forEach(el => el.inert = v);
  };

  async function load(i){
    if (state !== 'ring') return;
    state = 'busy'; chosen = i; hover = false;
    const cd = cds[i], from = { ...pos[i] }, y0 = scrollY;
    // make sure the whole player is on screen, with the circle complete
    const y1 = still ? y0 : scrolled() < 2.05 || folded() > 0 ? formedY() : y0;
    hold(true);
    cd.classList.add('chosen'); pin.classList.add('picking');
    const turns = Math.round(from.r / 360) * 360 + 360;
    await tween(950, e => {
      if (y1 !== y0) { goto(mix(y0, y1, e)); shown = Math.max(shown, mix(shown, .86, e)); }
      const arc = Math.sin(Math.PI * e);
      place(i, { x: mix(from.x, seatX, e), y: mix(from.y, seatY, e) - arc * 70, s: mix(from.s, seatD / D, e) + arc * .22, r: mix(from.r, turns, e), o: 1 });
    });
    seat.innerHTML = cd.innerHTML; cd.style.visibility = 'hidden';              // the disc is now on the tray
    tip.textContent = 'Disc on the tray.';
    await wait(260);
    drive.classList.add('busy'); tip.textContent = `Reading ${COURSES[i].name}…`;
    await tween(620, e => { tray.style.transform = `translateY(${-101 * e}%)`; });
    await wait(300);
    drive.classList.remove('busy'); drive.classList.add('read');
    fill(COURSES[i]);
    state = 'open';
    panel.inert = false; panel.classList.add('open'); shade.classList.add('on');
    x.focus({ preventScroll: true });
  }

  async function eject(){
    if (state !== 'open') return;
    state = 'busy';
    const i = chosen, cd = cds[i];
    demo.querySelector('video')?.pause();
    panel.classList.remove('open'); shade.classList.remove('on'); panel.inert = true;
    await wait(420);
    drive.classList.remove('read'); drive.classList.add('busy'); tip.textContent = 'Ejecting…';
    await tween(560, e => { tray.style.transform = `translateY(${-101 * (1 - e)}%)`; });
    drive.classList.remove('busy');
    await wait(140);
    seat.innerHTML = ''; cd.style.visibility = '';
    pin.classList.remove('picking');
    shown = Math.max(shown, p = progress());
    await tween(800, e => {
      const to = slot(i), arc = Math.sin(Math.PI * e);
      place(i, { x: mix(seatX, to.x, e), y: mix(seatY, to.y, e) - arc * 60, s: mix(seatD / D, to.s, e) + arc * .15, r: mix(to.r - 360, to.r, e), o: 1 });
    });
    cd.classList.remove('chosen'); tip.textContent = 'Insert another disc.';
    chosen = -1; state = 'ring'; lastP = progress();
    hold(false);
    cd.focus({ preventScroll: true });
  }

  cds.forEach((c, i) => {
    c.addEventListener('click', () => load(i));
    c.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    c.addEventListener('pointerleave', () => { hover = false; });
    c.addEventListener('focus', () => {                     // keyboard users get the finished circle
      if (state === 'ring' && c.matches(':focus-visible') && (progress() < FULL || folded() > 0)) goto(formedY());
    });
  });
  x.addEventListener('click', eject);
  shade.addEventListener('click', eject);
  addEventListener('keydown', e => { if (e.key === 'Escape') eject(); });
  shade.addEventListener('wheel', e => e.preventDefault(), { passive: false });
  panel.setAttribute('data-lenis-prevent', '');
  addEventListener('resize', () => {
    size(); shut = -1; lift(); fold();
    if (state === 'open') place(chosen, { x: seatX, y: seatY, s: seatD / D, r: 0, o: 1 });
  });
  window.discLibrary = { formedY };
  size(); lift(); fold();
  if (still) { shown = 1; draw(); }
  document.fonts.load('30px "UM Script"').then(size);
  });
}

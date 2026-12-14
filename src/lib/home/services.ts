// @ts-nocheck
/* Pinned services section with the drawn laptop / phone card. */

import { trackGlobalListeners } from "@/lib/dispose";

export function initServices(): () => void {
  return trackGlobalListeners(() => {

  const $ = s => document.querySelector(s);
  const sec = $('#services'), track = $('#svcTrack'), pin = $('#svcPin'), wash = $('#svcWash'), canvas = $('#svcCard'), panel = $('#svcPanel');
  const phone = $('#svcPhone'), word = $('#svcWord'), head = $('#svcHead'), notes = $('#svcNotes'), count = $('#svcCount');
  const dots = [...pin.querySelectorAll('.dot')], rows = [...sec.querySelectorAll('.svc-row')], crest = sec.querySelector('.crest'), big = pin.querySelector('.big');
  const labs = [...wash.querySelectorAll('.lab')], g = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = v => Math.min(1, Math.max(0, v)), range = (v, a, b) => clamp((v - a) / (b - a)), smooth = t => t * t * (3 - 2 * t);
  const mq = $('#svcMq'), stage = $('#svcStage'), page = $('#svcPage'), community = page.querySelector('.community'), cta = $('#svcCta');
  const LEAD = 1.25, HOLD = .5;      // screen heights spent turning the map page into the card, and resting on the phone
  let W, H, cw, ch, dpr, s1, y0, y1, maxS, front, back, pinH, drawn = -1, near = false, queued = false;

  /* zoom out of the map page: it shrinks to the height of the card, then turns over and the card is on its back */
  function turnOver(t){
    const end = ch / H, k = smooth(range(t, 0, .74)), a = 180 * smooth(range(t, .6, 1));
    page.dataset.zoom = t > 0 ? '1' : '';
    page.style.visibility = a >= 90 ? 'hidden' : '';
    canvas.style.visibility = a >= 90 ? 'visible' : 'hidden';
    page.style.willChange = t > 0 && t < 1 ? 'transform' : '';
    page.style.transform = t > 0 ? `translateY(${(y0 - H / 2) * k}px) perspective(1600px) rotateY(${Math.min(90, a).toFixed(2)}deg) scale(${Math.pow(end, k).toFixed(4)})` : '';
    const r = Math.round(Math.min(1, t / .2) * 14 / end / 4) * 4;
    page.style.clipPath = t > 0 ? `inset(${pinH - H}px 0 0 0 round ${r}px)` : '';
    return a;
  }

  /* ── the card, painted once to two flat textures (front and back) ── */
  const sheet = () => { const c = document.createElement('canvas'); c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr); const x = c.getContext('2d'); x.scale(c.width / 240, c.height / 340); return [c, x]; };
  const box = (x, l, t, w, h, r, f) => { x.beginPath(); x.roundRect(l, t, w, h, r); x.fillStyle = f; x.fill(); };
  const mark = new Image(); mark.src = '/brand/logo-symbol.webp'; mark.onload = () => { if (typeof size === 'function') size(); };
  const loop = (x, l, t, k, colour, w) => { x.save(); x.translate(l, t); x.scale(k, k); x.strokeStyle = colour; x.lineWidth = w; x.lineCap = 'round'; x.stroke(new Path2D('M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0')); x.restore(); };
  function paint(){
    let c, x;
    [c, x] = sheet(); front = c;
    box(x, 0, 0, 240, 340, 14, '#f6f4fa');
    if (mark.complete) x.drawImage(mark, 16, 22, 46, 31.5);               // the logo mark, where the old shield and loop were
    x.textBaseline = 'alphabetic';
    x.fillStyle = '#77727f'; x.font = '500 11px "UM Sans", sans-serif'; x.fillText('SkillSync Infinity', 18, 80);
    x.fillStyle = '#171615'; x.font = '600 24px "UM Sans", sans-serif';
    ['Run a real ad', 'campaign, not', 'a pretend one.'].forEach((t, i) => x.fillText(t, 18, 108 + i * 27));
    x.fillStyle = '#4c4953'; x.font = '500 11.5px "UM Sans", sans-serif';
    ['Live online. Real Meta and Google', 'platforms. Work you can show.'].forEach((t, i) => x.fillText(t, 18, 192 + i * 16));
    let px = 18;
    x.font = '600 10px "UM Sans", sans-serif';
    [['Meta Ads', '#6840ff'], ['Google Ads', '#2f8f83'], ['AI tools', '#e07a4f']].forEach(([t, col]) => {
      const w = x.measureText(t).width + 22;
      box(x, px, 272, w, 24, 12, '#fff'); box(x, px + 7, 281, 6, 6, 3, col);
      x.fillStyle = '#171615'; x.fillText(t, px + 16, 287.5); px += w + 5;
    });
    x.fillStyle = '#8b8693'; x.font = '500 9.5px "UM Sans", sans-serif'; x.textAlign = 'center';
    x.fillText('Future skills, synced till infinity.', 120, 322);

    [c, x] = sheet(); back = c;
    box(x, 0, 0, 240, 340, 14, '#4a27c9');
    x.save(); x.clip();
    for (let r = 0; r < 11; r++) for (let k = -1; k < 5; k++) if (mark.complete) {      // a tiled pattern of the logo mark
      x.globalAlpha = (r + k) % 2 ? .9 : .35; x.drawImage(mark, k * 56 + (r % 2) * 28 + 2, r * 33 - 2, 40, 27.4);
    }
    x.globalAlpha = 1;
    x.restore();
  }

  /* ── the twist: every thin row of the card turns about the vertical axis, lower rows a little later ── */
  function twist(T){
    if (Math.abs(T - drawn) < .0015 && drawn >= 0) return;
    drawn = T;
    const w = canvas.width, h = canvas.height, tw = front.width, th = front.height;
    g.clearRect(0, 0, w, h); g.imageSmoothingQuality = 'high';
    const left = (w - tw) / 2, top = Math.round((h - th) / 2);
    if (T <= 0 || T >= 1) { g.drawImage(front, left, top); return; }
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = Math.max(1, Math.round(dpr)), half = tw / 2, F = tw * 2.4, wave = Math.sin(Math.PI * T);
    for (let sy = 0; sy < th; sy += step) {
      const v = sy / th, a = Math.PI * 2 * ease(clamp(T * 1.45 - v * .45)), c = Math.cos(a), s = Math.sin(a);
      const img = c >= 0 ? front : back, cx = w / 2 + wave * Math.sin(v * Math.PI * 1.6) * tw * .07;
      const wide = Math.max(1, half * Math.abs(c)), kr = F / (F - half * s), kl = F / (F + half * s), sh = Math.min(step, th - sy);
      g.drawImage(img, 0, sy, half, sh, cx - wide * kl, top + sy, wide * kl + .6, sh + .6);
      g.drawImage(img, half, sy, half, sh, cx, top + sy, wide * kr, sh + .6);
      const shade = (1 - Math.abs(c)) * .34;
      if (shade > .02) {
        g.globalCompositeOperation = 'source-atop'; g.fillStyle = `rgba(40,18,100,${shade})`;
        g.fillRect(cx - wide * kl, top + sy, wide * (kl + kr), sh);
        g.globalCompositeOperation = 'source-over';
      }
    }
  }

  function size(){
    W = stage.clientWidth; H = stage.clientHeight; dpr = Math.min(2, devicePixelRatio || 1);
    pinH = H;
    if (!still) {
      /* a page taller than the window scrolls normally first and sticks once its end is in view */
      pinH = Math.max(H, community.offsetHeight);
      pin.style.height = `${pinH}px`; pin.style.top = `${H - pinH}px`;
      track.style.height = `${pinH + (2.5 + LEAD + HOLD) * H}px`;
      page.style.transformOrigin = `50% ${pinH - H / 2}px`;
    }
    const tall = H > W;
    cw = Math.round(Math.min(Math.max(H * .3, 200), W * .62)); ch = Math.round(cw * 340 / 240);
    s1 = tall ? .74 : .78; y0 = H * .55; y1 = H * (tall ? .57 : .59);
    canvas.width = Math.round(cw * 1.6 * dpr); canvas.height = Math.round(ch * 1.04 * dpr);
    canvas.style.width = `${canvas.width / dpr}px`; canvas.style.height = `${canvas.height / dpr}px`;
    const pw = cw * s1 * 1.22, top = y1 - ch * s1 / 2 - Math.max(64, pw * .34);
    Object.assign(phone.style, { left: `${(W - pw) / 2}px`, width: `${pw}px`, top: `${top}px`, height: `${pw * 2.06}px` });
    phone.style.setProperty('--pw', `${pw}px`);
    cta.style.top = `${y1 + ch * s1 / 2 - top - pw * .046 + 16}px`;
    maxS = Math.hypot(W, H) * 2.15;
    paint(); drawn = -1; draw();
  }

  function draw(){
    queued = false;
    const box = track.getBoundingClientRect();
    const q = still ? 99 : (-box.top - (pinH - H)) / H;  // screen heights scrolled since the page stuck
    const u = still ? 2 : q - LEAD;                      // the card chapter's own clock

    if (box.bottom > 0) {
      const flip = still ? 180 : turnOver(range(q, .15, LEAD - .05));
      mq.classList.toggle('rest', !still && (q <= .15 || u >= .98));   // runs only while it can be seen
      const m = range(u, .12, .98), e = Math.pow(m, 1.55);
      wash.style.visibility = m > 0 ? 'visible' : 'hidden';
      wash.classList.toggle('full', m >= 1);
      if (m > 0 && m < 1) {
        const S = e * maxS, at = `${W / 2 - S / 2}px ${y0 - S / 2}px`, to = `${S}px ${S}px`;
        for (const k of ['-webkit-mask', 'mask']) { wash.style.setProperty(`${k}-size`, to); wash.style.setProperty(`${k}-position`, at); }
      }
      dots.forEach(d => d.style.opacity = Math.sin(Math.PI * range(u, .12, .75)));

      twist(smooth(range(u, .16, 1.4)));
      const move = smooth(range(u, .95, 1.5)), y = y0 + (y1 - y0) * move, k = 1 + (s1 - 1) * move;
      canvas.style.transform = `translate(${(W - canvas.width / dpr) / 2}px,${y - canvas.height / dpr / 2}px) scale(${k})`
        + (flip < 180 ? ` perspective(1600px) rotateY(${(flip - 180).toFixed(2)}deg)` : '');

      const lab = range(u, .7, 1);
      labs.forEach(l => l.style.opacity = lab);
      notes.style.opacity = range(u, 1.05, 1.4);
      word.style.opacity = .3 * range(u, .75, 1.05) * (1 - range(u, 1.2, 1.38));
      const say = smooth(range(u, 1.28, 1.58));
      head.style.opacity = .72 * say; head.style.transform = `translateY(${(1 - say) * 3}vh)`;
      const ph = smooth(range(u, .92, 1.55));            // comes up from below, tipped back, and straightens
      phone.style.visibility = ph > 0 ? 'visible' : 'hidden';
      phone.style.transform = ph < 1 ? `translateY(${((1 - ph) * (H - parseFloat(phone.style.top) + 30)).toFixed(1)}px) perspective(1400px) rotateX(${((1 - ph) * 24).toFixed(2)}deg)` : '';
      count.textContent = Math.round(36 * range(u, .3, 1.5));
    }

    /* the panel arrives a few degrees off and straightens as it reaches the top */
    const top = sec.getBoundingClientRect().top + panel.offsetTop;
    panel.style.transform = !still && top > 0 ? `rotate(${(4 * clamp(top / H)).toFixed(3)}deg)` : '';

    /* rows slide into line, fade up and their pictures grow as they come into view */
    const rowsTop = rows[0].parentNode.getBoundingClientRect().top;
    rows.forEach((r, i) => {
      const t = rowsTop + r.offsetTop - rows[0].offsetTop;
      const q = still ? 1 : smooth(range(H * 1.02 - t, 0, H * .46));
      const d = (1 - q) * (H > W ? W * .06 : W * .09);        // inset from both sides until it arrives
      r.style.setProperty('--d', `${d.toFixed(1)}px`); r.style.setProperty('--k', (1 - 2 * d / W).toFixed(4));
      r.style.opacity = .1 + .9 * q;
      r.querySelector('svg').style.transform = `scale(${.5 + .5 * q})`;
    });
    crest.classList.toggle('alt', rowsTop < H * .12);
  }

  /* the pictures in the middle lean a little toward the pointer, sideways only */
  if (!still && matchMedia('(hover: hover) and (pointer: fine)').matches) rows.forEach(row => {
    const pic = row.querySelector('.m svg');
    let x = 0, to = 0, raf = 0, last = 0;
    const step = now => {
      const k = 1 - Math.pow(1 - .06, Math.min(4, Math.max(0, now - last) / 16.7));
      last = now; x += (to - x) * k;
      if (Math.abs(to - x) < .05) x = to;
      pic.style.translate = x ? `${x.toFixed(2)}px 0px` : '';
      raf = x === to ? 0 : requestAnimationFrame(step);
    };
    const aim = v => { to = v; if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    row.addEventListener('pointermove', e => {
      const b = row.getBoundingClientRect();
      aim(Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (b.width / 2))) * 22);       // at most 22px
    });
    row.addEventListener('pointerleave', () => aim(0));
  });

  const queue = () => { if (near && !queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', queue, { passive: true });
  new IntersectionObserver(([e]) => { near = e.isIntersecting; queue(); }, { rootMargin: '100% 0px' }).observe(sec);
  let wait; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(size, 150); });
  size();
  let tall = community.offsetHeight;
  new ResizeObserver(() => { if (community.offsetHeight !== tall) { tall = community.offsetHeight; size(); } }).observe(community);
  document.fonts.load('600 24px "UM Sans"').then(size, () => {});
  });
}

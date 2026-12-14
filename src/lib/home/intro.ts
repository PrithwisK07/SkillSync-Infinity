// @ts-nocheck
/* Loader signature, hero card, marquee and toolkit timeline (gsap), ported 1:1 from the original script. */
import gsap from "gsap";
import { trackGlobalListeners } from "@/lib/dispose";

export function initIntro(): () => void {
  return trackGlobalListeners(() => {

  /* ═══════ TIMING KNOBS ═══════ */
  const CFG = {
    penSpeed: 5200,      // viewBox units per second (higher = faster writing)
    penLift: 0.03,       // pause between strokes (s)
    inkHead: 150,        // length of the white "wet ink" tip
    strokeWidth: 15,
    holdAfterWrite: 0.1,
    curtainTime: 0.75,
    cardWidth: 0.40,     // card width at the end of the scroll (share of screen)
    cardHeight: 0.52,    // card height at the end of the scroll (was 0.40)
    cardWidthPhone: 0.74,// wider card on portrait screens
    scrollSmoothing: 0.24
  };

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const loader = $('#loader'), hero = $('#hero'), nav = $('#nav');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // simple illustrated avatars
  const tones = [['#c4577a','#f1c3a5','#4a1f2e'],['#e8a62b','#8d5a3b','#1e1a17'],['#7a4a5c','#e0a986','#2a1a14'],['#ece9df','#b9795a','#2d5a34'],['#6c8f2f','#f0c8a8','#6b3a1c']];
  $('#faces').innerHTML = tones.map(([bg,skin,hair]) => `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="${bg}"/><circle cx="20" cy="16" r="10" fill="${hair}"/><path d="M6 40c1-17 27-17 28 0z" fill="${hair}"/><circle cx="20" cy="19" r="7.5" fill="${skin}"/><path d="M11 40c1-12 17-12 18 0z" fill="${skin}"/></svg>`).join('');

  // duplicate marquee content so each row loops seamlessly (-50%)
  $$('.row').forEach(r => { const g = r.firstElementChild; r.appendChild(g.cloneNode(true)); });

  /* ───── MacBook: a small 3D model projected into SVG (no extra library) ─────
     SWAP POINT: for a photo or render, replace the <svg id="laptop"> with an <img> and delete this block. */
  const POSE = {                                         // degrees. lid = opening angle between screen and keyboard
    from: { lid: 12, yaw: -8,  pitch: 19, roll: 0 },     // intro starts here...
    to:   { lid: 52, yaw: -40, pitch: 22, roll: -10 },   // ...and settles here
    front:{ lid: 91.5, yaw: 0, pitch: 1.5, roll: 0 }     // scrolling turns it to face the viewer
  };
  const drawLaptop = (() => {
    const svg = document.querySelector('#laptop'), gShadow = svg.querySelector('.shadow'), gBody = svg.querySelector('.body');
    const W = 500, D = 330, TB = 30, L = 650, TL = 14, FLOOR = -215, CAM = 2800, RAD = Math.PI / 180;
    let P, U, M, seen = [], inner = false;
    const rot = ([x, y, z]) => {
      const cy = Math.cos(P.yaw * RAD), sy = Math.sin(P.yaw * RAD), cp = Math.cos(P.pitch * RAD), sp = Math.sin(P.pitch * RAD),
            cr = Math.cos(P.roll * RAD), sr = Math.sin(P.roll * RAD);
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      return [x1 * cr - y2 * sr, x1 * sr + y2 * cr, z2];
    };
    const pr = p => { const [x, y, z] = rot(p), k = CAM / (CAM - z), q = [x * k, -y * k]; seen.push(q); return q; };
    const facing = (point, normal) => { const p = rot(point), n = rot(normal); return -n[0] * p[0] - n[1] * p[1] + n[2] * (CAM - p[2]) > 0; };
    const d = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
    const poly = (pts3, fill, extra = '') => `<path d="${d(pts3.map(pr))}" fill="${fill}" ${extra}/>`;
    const round = (x0, x1, v0, v1, r, n = 6) => {        // rounded rectangle outline with outward normals
      const out = [];
      [[x1 - r, v1 - r, 0], [x0 + r, v1 - r, 90], [x0 + r, v0 + r, 180], [x1 - r, v0 + r, 270]].forEach(([cx, cv, a]) => {
        for (let i = 0; i <= n; i++) { const t = (a + 90 * i / n) * RAD; out.push([cx + r * Math.cos(t), cv + r * Math.sin(t), Math.cos(t), Math.sin(t)]); }
      });
      return out;
    };
    const mix = (t) => { const a = [72, 77, 71], b = [232, 235, 230]; return `rgb(${a.map((c, i) => Math.round(c + (b[i] - c) * t))})`; };
    const walls = (outline, top, bottom, normalOf) => outline.map((a, i) => {
      const b = outline[(i + 1) % outline.length];
      const n = normalOf((a[2] + b[2]) / 2, (a[3] + b[3]) / 2);
      if (!facing(top(a), n)) return '';
      const r = rot(n), len = Math.hypot(...r) || 1;
      const light = Math.max(0, (-.45 * r[0] + .75 * r[1] + .5 * r[2]) / len);
      const c = mix(Math.min(1, .16 + .84 * light));
      return poly([top(a), top(b), bottom(b), bottom(a)], c, `stroke="${c}" stroke-width="1.2" stroke-linejoin="round"`);
    }).join('');

    /* base */
    const flat = (x0, x1, z0, z1, r, y = 0, n = 4) => round(x0, x1, z0, z1, r, n).map(([x, z]) => [x, y, z]);
    const rows = [
      [-282, 28, Array(14).fill(1)],
      [-248, 46, [...Array(13).fill(1), 1.5]],
      [-196, 46, [1.5, ...Array(13).fill(1)]],
      [-144, 46, [1.75, ...Array(11).fill(1), 1.75]],
      [-92, 46, [2.25, ...Array(10).fill(1), 2.25]],
      [-40, 52, [1, 1, 1, 1.25, 5, 1.25, 1, 1, 1, 1]]
    ];
    function base(){
      const o = round(-W, W, -D, D, 40);
      let s = walls(o, ([x, z]) => [x, 0, z], ([x, z]) => [x * (.985 - .085 * (P.turn || 0)), -TB, z * .985], (nx, nz) => [nx, -.18, nz]);
      s += poly(o.map(([x, z]) => [x, 0, z]), 'url(#deck)', 'stroke="#f4f6f1" stroke-width="2"');
      [1, -1].forEach(side => {                          // ports
        if (!facing([side * W, -14, 0], [side, 0, 0])) return;
        [[-250, 46], [-180, 30], [-128, 30]].forEach(([z, len]) =>
          s += poly([[side * (W - 1), -9, z], [side * (W - 1), -9, z + len], [side * (W - 1), -19, z + len], [side * (W - 1), -19, z]], '#2a2d28'));
      });
      s += poly(flat(-436, 436, -296, 24, 16), '#e7eae4');                // white backlight showing through the gaps between the keys
      let keys = '', dots = '';
      rows.forEach(([z, h, units]) => {
        const total = units.reduce((a, b) => a + b, 0), unit = 852 / total;
        let x = -426;
        units.forEach(u => {
          keys += d(flat(x + 3, x + u * unit - 3, z, z + h - 3, 8, 3, 2).map(pr));
          x += u * unit;
        });
      });
      s += `<path d="${keys}" fill="#161815" stroke="#ffffff" stroke-width="1.6"/>`;     // backlit caps: dark with a white glow round each key
      [-468, -454, 454, 468].forEach(x => { for (let z = -280; z <= 10; z += 17) { const q = pr([x, 0, z]); dots += `M${q[0].toFixed(1)} ${q[1].toFixed(1)}h0`; } });
      s += `<path d="${dots}" stroke="#6c706a" stroke-width="4.4" stroke-linecap="round"/>`;
      s += poly(flat(-205, 205, 66, 296, 18), '#b4b8b2', 'stroke="#868a84" stroke-width="2"');
      s += poly(flat(-84, 84, 312, 329, 8, 1), '#82867f');
      s += poly(flat(-420, 420, -328, -304, 11, 4), '#1c1e1a');
      if (P.turn > .5) s += poly([[-74, -1, D + 1], [74, -1, D + 1], [58, -13, D + 1], [-58, -13, D + 1]], '#8f938d', `opacity="${((P.turn - .5) * 2).toFixed(2)}"`);
      return s;
    }

    /* lid: coordinates are (x across, s = distance from the hinge, off = depth towards the viewer side) */
    const lidPt = (x, s, off = 0) => [x, TL + 4 + U[1] * s + M[1] * off, -D + 8 + U[2] * s + M[2] * off];
    const on = (a, b) => lidPt(-480 + a * 960, (L - 20) - b * (L - 52), TL / 2 + .6);   // a,b = 0…1 across the screen
    const cubic = (p, steps) => Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps, m = 1 - t;
      return [0, 1].map(k => m * m * m * p[0][k] + 3 * m * m * t * p[1][k] + 3 * m * t * t * p[2][k] + t * t * t * p[3][k]);
    });
    const loop = [
      [[500, 250], [452, 178], [336, 168], [336, 250]], [[336, 250], [336, 332], [452, 322], [500, 250]],
      [[500, 250], [548, 178], [664, 168], [664, 250]], [[664, 250], [664, 332], [548, 322], [500, 250]]
    ].flatMap(c => cubic(c, 24).slice(0, -1));
    const ribbon = (pts, width, map) => pts.map((a, i) => {          // thick line that foreshortens with the surface
      const b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len * width / 2, ny = dx / len * width / 2, ex = dx / len * 3, ey = dy / len * 3;
      return d([[a[0] - ex + nx, a[1] - ey + ny], [b[0] + ex + nx, b[1] + ey + ny], [b[0] + ex - nx, b[1] + ey - ny], [a[0] - ex - nx, a[1] - ey - ny]].map(p => pr(map(p))));
    }).join('');
    function lid(){
      const o = round(-W, W, 0, L, 40);
      inner = facing(lidPt(0, L / 2, TL / 2), M);
      let s = walls(o, ([x, v]) => lidPt(x, v, TL / 2), ([x, v]) => lidPt(x, v, -TL / 2), (nx, nv) => [nx, U[1] * nv, U[2] * nv]);
      if (!inner) {                                      // closed-ish: the outer shell is what we see
        s += poly(o.map(([x, v]) => lidPt(x, v, -TL / 2)), 'url(#alu)', 'stroke="#f1f3ee" stroke-width="2"');
        const LW = 300, LH = LW * 617 / 900, face = (dx, dv) => pr(lidPt(dx, L / 2 + dv, -TL / 2 - .6));
        const a = face(-LW / 2, -LH / 2), b = face(LW / 2, -LH / 2), c = face(-LW / 2, LH / 2);  // the logo lies flat on the lid, read from outside
        s += `<image href="/brand/logo-symbol.webp" width="900" height="617" transform="matrix(${[(b[0] - a[0]) / 900, (b[1] - a[1]) / 900, (c[0] - a[0]) / 617, (c[1] - a[1]) / 617, a[0], a[1]].map(n => n.toFixed(4)).join(' ')})"/>`;
        return s;
      }
      s += poly(o.map(([x, v]) => lidPt(x, v, TL / 2)), '#0f110e', 'stroke="#b9beb7" stroke-width="4"');
      const glass = round(-480, 480, 32, L - 20, 22).map(([x, v]) => lidPt(x, v, TL / 2 + .5));
      s += poly(glass, '#f4f4f4');                       // the wallpaper is the next page, laid on top in HTML
      return s;
    }
    function shadow(){                                   // an oval gradient lying on the floor: soft, and far cheaper than a blur
      const floor = FLOOR + (-44 - FLOOR) * (P.turn || 0);   // shadow closes up under a front-facing laptop
      const c = pr([0, floor, 0]), u = pr([W * 1.45, floor, 0]), v = pr([0, floor, D * 1.75]);
      return `<circle r="1" fill="url(#shade)" transform="matrix(${[u[0] - c[0], u[1] - c[1], v[0] - c[0], v[1] - c[1], c[0], c[1]].map(n => n.toFixed(1)).join(' ')})"/>`;
    }
    function draw(pose){
      P = pose; const t = pose.lid * RAD;
      U = [0, Math.sin(t), Math.cos(t)]; M = [0, -Math.cos(t), Math.sin(t)];
      seen = [];
      gShadow.innerHTML = shadow();
      seen = [];
      gBody.innerHTML = base() + lid();
      if (size) {                                        // keep the middle of the laptop in the middle of the artboard
        const [cx, cy] = middle();
        svg.setAttribute('viewBox', `${cx - size[0] / 2} ${cy - size[1] / 2} ${size[0]} ${size[1]}`);
        svg.style.setProperty('--float', `${(8 * (1 - (P.turn || 0))).toFixed(2)}px`);   // stops floating once front-on
        draw.laptopWidth = Math.max(...seen.map(p => p[0])) - Math.min(...seen.map(p => p[0]));
        draw.quad = [on(0, 0), on(1, 0), on(1, 1), on(0, 1)].map(pr).map(([x, y]) => [x - cx, y - cy]);   // screen corners
        draw.inner = inner; draw.float = 8 * (1 - (P.turn || 0));
        draw.after?.();
      }
    }
    let size = null;
    const middle = () => [0, 1].map(k => { const v = seen.map(p => p[k]); return (Math.min(...v) + Math.max(...v)) / 2; });
    draw(POSE.to);                                       // size the artboard from the resting pose
    const xs = seen.map(p => p[0]), ys = seen.map(p => p[1]), pad = 12;
    size = [Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2];
    draw.size = size;
    draw({ ...POSE.front, turn: 1 });
    const [mx, my] = middle(), a = pr(on(0, 0)), b = pr(on(1, 1));
    draw.screen = { x0: a[0] - mx, y0: a[1] - my, x1: b[0] - mx, y1: b[1] - my };
    draw(POSE.to);
    return draw;
  })();
  const poseState = { t: 1, turn: 0, logo: 1 };
  const applyPose = () => {
    const { t, turn, logo } = poseState, p = { turn, logo };
    for (const k in POSE.to) {
      const rest = POSE.from[k] + (POSE.to[k] - POSE.from[k]) * t;
      p[k] = rest + (POSE.front[k] - rest) * turn;
    }
    drawLaptop(p);
  };

  applyPose();
  if (!gsap) {
    document.querySelector('#after').style.marginTop = '0'; loader.hidden = true; return; }   // library blocked: show the page statically

  /* ───── build pen strokes ───── */
  const sig = $('#signature');
  const sources = $$('#signature path');
  const NS = 'http://www.w3.org/2000/svg';
  // split compound paths so every pen-down is animated on its own
  const ds = sources.flatMap(p => p.getAttribute('d').split(/(?=M)/).filter(s => s.trim()));
  const subText = $('#subline');
  sources.forEach(p => p.remove());
  const ink = document.createElementNS(NS,'g'), wet = document.createElementNS(NS,'g');
  sig.append(ink, wet);
  // crop the viewBox to the lettering so the box centre is the visual centre
  function fitSignature(){
    const b = sig.getBBox(), pad = 14;
    sig.setAttribute('viewBox', `${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
  }
  const mk = (g, d, color, w, dx, dy) => {
    const p = document.createElementNS(NS,'path');
    p.setAttribute('d', d); p.setAttribute('stroke', color); p.setAttribute('stroke-width', w);
    if (dx || dy) p.setAttribute('transform', `translate(${dx} ${dy})`);
    g.appendChild(p); return p;
  };
  const strokes = ds.map(d => {
    // two offset passes imitate an angled calligraphy nib (thick downstrokes, fine upstrokes)
    const lime = [mk(ink,d,'var(--lime)',CFG.strokeWidth,0,0), mk(ink,d,'var(--lime)',CFG.strokeWidth*.7,2,0)];
    const white = [mk(wet,d,'#fff',CFG.strokeWidth,0,0), mk(wet,d,'#fff',CFG.strokeWidth*.7,2,0)];
    return { lime, white, len: lime[0].getTotalLength(), drawn: 0, head: CFG.inkHead };
  });

  function paint(s){
    const d = s.drawn * s.len, h = Math.min(s.head, d), gap = s.len + 100;
    s.lime.forEach(p => { p.style.strokeDasharray = `${d} ${gap}`; p.style.visibility = d > .5 ? 'visible' : 'hidden'; });
    s.white.forEach(p => {
      p.style.strokeDasharray = `${h} ${gap}`; p.style.strokeDashoffset = `${h - d}`;
      p.style.visibility = h > .5 ? 'visible' : 'hidden';
    });
  }

  /* ───── initial states ───── */
  const product = $('#product'), lift = $('#lift'), rises = $$('.rise'), scripts = $$('.scr'), faces = $$('#faces svg');
  const navin = $$('.navin'), sigWrap = $('#sigWrap'), subline = subText;

  function reset(){
    strokes.forEach(s => { s.drawn = 0; s.head = CFG.inkHead; paint(s); });
    fitSignature();
    gsap.set(loader, { yPercent: 0, display: 'flex' });
    gsap.set(sigWrap, { y: 0 });
    gsap.set(subline, { opacity: 0, y: 12 });
    gsap.set(lift, { y: () => innerHeight * .9 });
    poseState.t = 0; applyPose();
    gsap.set(rises, { yPercent: 125 });
    gsap.set(scripts, { clipPath: 'inset(-20% 103% -21% -2%)' });
    gsap.set('.watermark', { opacity: 1, clipPath: 'inset(-1% 101% -3% 0%)' });
    gsap.set(navin, { y: -18, opacity: 0 });
    gsap.set('.buy, .proof p', { y: 24, opacity: 0 });
    gsap.set(faces, { x: -70, opacity: 0 });
  }

  let tl;
  function play(){
    tl && tl.kill(); nav.classList.remove('ready');
    scrollTo(0, 0); introDone = false; target = current = 0; measure(); render(0);
    root.classList.add('locked'); delete root.dataset.ready;
    reset();
    tl = gsap.timeline({ onComplete(){
      root.classList.remove('locked'); introDone = true; measure();
      // drop inline transforms so CSS (and the scroll effect) takes over cleanly
      gsap.set(navin, { clearProps: 'transform,opacity' });
      loader.style.display = 'none'; nav.classList.add('ready'); root.dataset.ready = '1';
    }});

    /* 1 ─ handwriting */
    let t = 0.1;
    strokes.forEach(s => {
      const dur = Math.max(.16, s.len / CFG.penSpeed);
      tl.to(s, { drawn: 1, duration: dur, ease: 'sine.inOut', onUpdate: () => paint(s) }, t);
      tl.to(s, { head: 0, duration: .35, ease: 'power1.out', onUpdate: () => paint(s) }, t + dur);
      t += dur + CFG.penLift;
    });
    tl.to(subline, { opacity: 1, y: 0, duration: .55, ease: 'power3.out' }, t - .1);

    /* 2 ─ curtain: small downward tug, then pulled up */
    const up = t + .3 + CFG.holdAfterWrite;
    tl.to(sigWrap, { y: 16, duration: .32, ease: 'power2.inOut' }, up - .2)
      .to(loader, { yPercent: -100, duration: CFG.curtainTime, ease: 'expo.inOut' }, up)
      .to(sigWrap, { y: () => innerHeight * .28, duration: CFG.curtainTime, ease: 'expo.inOut' }, up);

    /* 3 ─ hero entrance */
    const h = up + CFG.curtainTime * .45;
    tl.to('.watermark', { clipPath: 'inset(-1% -2% -3% -4%)', duration: 1.9, ease: 'power1.inOut' }, h + .2)
      .to(lift, { y: 0, duration: 1.7, ease: 'expo.out' }, h + .05)
      .to(poseState, { t: 1, duration: 1.8, ease: 'power3.inOut', onUpdate: applyPose }, h + .25)
      .to(rises, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: .16 }, h + .15)
      .to(scripts, { clipPath: 'inset(-20% -1% -21% -2%)', duration: .9, ease: 'power1.inOut', stagger: .35 }, h + .85)
      .to('.buy, .proof p', { y: 0, opacity: 1, duration: .8, ease: 'power3.out', stagger: .1 }, h + .55)
      .to(faces, { x: 0, opacity: 1, duration: .8, ease: 'back.out(1.4)', stagger: .08 }, h + .7)
      .to(navin, { y: 0, opacity: 1, duration: .7, ease: 'power3.out', stagger: .05 }, h + .6);
    tl.timeScale(1.6);                                   // the whole entrance runs 1.6x faster
  }

  /* ───── 4 ─ scroll: hero shrinks over the marquee ───── */
  const track = $('#track'), dim = $('#dim'), frame = $('#frame');
  const bars = $$('#frame i');
  let target = 0, current = 0, introDone = false;
  const glide = { x: 0, y: 0, fit: 1, width: 0, height: 0, w: .4, s: .52 };
  function measure(){                                   // layout is read here, never while scrolling
    glide.width = hero.offsetWidth; glide.pw = product.offsetWidth; glide.height = hero.offsetHeight;
    glide.w = innerWidth <= innerHeight ? CFG.cardWidthPhone : CFG.cardWidth;
    glide.s = Math.max(glide.w, CFG.cardHeight);        // content scales to the longer side, the other is trimmed
    const px = product.offsetWidth / drawLaptop.size[0];   // screen px per drawing unit
    // final size: the front-facing laptop (about 1130 units wide) spans 82% of the card
    glide.fit = glide.w / glide.s * glide.width * .82 / (1130 * px);
    glide.x = glide.width / 2 - (product.offsetLeft + product.offsetWidth / 2);
    glide.y = glide.height / 2 - (product.offsetTop + product.offsetHeight / 2);
    if (page) sizePage();
  }

  /* the intro played backwards: same moves as the entrance, last in is first out, scrubbed by scroll */
  const exit = gsap.timeline({ paused: true });
  const leave = (els, from, to, at) => exit.fromTo(els, from, { immediateRender: false, ...to }, at);
  leave([...scripts].reverse(), { clipPath: 'inset(-20% -1% -21% -2%)' },
    { clipPath: 'inset(-20% 103% -21% -2%)', duration: .8, ease: 'power1.inOut', stagger: .25 }, 0);
  leave([...faces].reverse(), { x: 0, autoAlpha: 1 },
    { x: -70, autoAlpha: 0, duration: .6, ease: 'back.in(1.4)', stagger: .07 }, .15);
  leave($$('.proof p, .buy'), { y: 0, autoAlpha: 1 },
    { y: 40, autoAlpha: 0, duration: .6, ease: 'power2.in', stagger: .12 }, .4);
  leave([...rises].reverse(), { yPercent: 0 },
    { yPercent: 125, duration: .9, ease: 'power2.inOut', stagger: .18 }, .65);
  leave($$('.watermark'), { clipPath: 'inset(-1% -2% -3% -4%)' },
    { clipPath: 'inset(-1% 101% -3% 0%)', duration: 1.1, ease: 'power1.inOut' }, .95);

  const clamp = v => Math.min(1, Math.max(0, v));
  const range = (p, a, b) => clamp((p - a) / (b - a));
  const smooth = t => t * t * (3 - 2 * t);

  /* card wheel: runs only on the real page while visible; the copy on the laptop screen is a still of it */
  var spin = null, ghost = null, isThere = false, kitSeen = true;
  function wheelState(){
    if (!spin) return;
    if (isThere && kitSeen && !reduced) spin.play();
    else { spin.pause(); stillWheel(-360 * ((spin.currentTime || 0) % 90000) / 90000); }
  }
  function stillWheel(turn){
    ghost.style.rotate = `${turn}deg`;
    const reach = innerWidth <= innerHeight ? 42 : 64;                 // degrees either side of the top
    [...ghost.children].forEach((card, i) => {
      const a = (((i * 20 + turn) % 360) + 540) % 360 - 180;
      card.style.display = Math.abs(a) < reach ? '' : 'none';
    });
  }
  function setThere(v){
    if (v === isThere) return;
    isThere = v; stage.classList.toggle('gone', v); stage.inert = v; wheelState();
  }
  function readScroll(){
    const end = after.offsetTop;                       // the zoom finishes exactly where the real page reaches the top
    target = end > 0 ? clamp(scrollY / end) : 0;
    const there = end > 0 && scrollY >= end - 1;
    setThere(there);
    if (there && glide.width && current < 1) { current = 1; render(1); }
  }

  let rasterZ = 0, cornersAt = 1;
  const marquee = $('.marquee'), stage = $('.stage'), camera = $('#camera'), grain = $('.hero .grain'), grainBase = +getComputedStyle(grain).opacity;
  const CARD_PART = 240 / 420;
  let rawP = 0;
  const after = $('#after');                         // share of the scroll that builds the card; the rest zooms in

  /* push in on the screen until it fills the window, its top edge (and notch) at the top */
  function fitting(){
    const s = drawLaptop.screen, k = glide.pw / drawLaptop.size[0] * glide.fit * glide.s;
    const W = glide.width, H = glide.height;
    const end = 1.06 * Math.max(W / ((s.x1 - s.x0) * k), H / ((s.y1 - s.y0) * k));   // 6% over, hides the rounded corners
    return { s, k, W, H, end, screenW: end * (s.x1 - s.x0) * k };
  }
  function zoom(z){
    const { s, k, W, H, end, screenW } = fitting();
    const tx = W / 2 - end * (W / 2 + (s.x0 + s.x1) / 2 * k), ty = -end * (H / 2 + s.y0 * k);
    const Z = Math.pow(end, smooth(z)), a = (Z - 1) / (end - 1);
    const Y0 = H / 2 + s.y0 * k, sides = Math.min(.95, W / screenW) * .94;        // size at which the sides show
    const u = Z / end, wide = W / screenW > .8;   // upright phones: the sides are far off, so the top just slides as before
    const Ty = (wide ? Y0 * smooth(clamp((sides - u) / (sides - 1 / end))) - 2 * clamp((1 - u) / .02) : Y0 * (1 - u) / (1 - 1 / end)) - Z * Y0;   // 2px: no hairline
    const corners = wide ? Math.round(clamp((sides * 1.02 - u) / .05) * 20) / 20 : 1;      // top corners round off only once the sides show
    if (corners !== cornersAt) { cornersAt = corners; camera.style.setProperty('--tc', corners); }
    if (z > 0 && z < 1) {
      const stale = !rasterZ || Z / rasterZ > 1.35 || rasterZ / Z > 1.35;
      if (stale) rasterZ = Z;
      camera.style.willChange = stale ? 'auto' : 'transform';
    } else { rasterZ = 0; camera.style.willChange = 'auto'; }
    // nothing behind the card needs drawing once the card covers the window
    const edgeX = a * tx + Z * W * (1 - glide.w) / 2, edgeY = Ty + Z * H * (1 - CFG.cardHeight) / 2;
    marquee.classList.toggle('off', rawP < .004 || (edgeX <= 0 && edgeY <= 0 && edgeX + Z * W * glide.w >= W && edgeY + Z * H * CFG.cardHeight >= H));
    camera.style.transform = z > 0 ? `translate(${a * tx}px,${Ty}px) scale(${Z})` : '';
    // tint, grain, frame and header clear away so the screen is clean
    const gone = range(z, 0, .3);
    grain.style.opacity = z > 0 ? grainBase * (1 - gone) : '';
  }

  function render(p){
    const z = range(p, CARD_PART, 1);
    rawP = p;
    p = clamp(p / CARD_PART);
    const shrink = smooth(range(p, 0, .86));           // last 14% holds the final frame
    const scale = 1 - (1 - glide.s) * shrink;
    // content scales evenly (nothing stretches); the edges are trimmed to reach the card's own proportions
    const trim = smooth(range(shrink, .45, 1));
    const cutX = (1 - glide.w / glide.s) * trim * glide.width / 2;
    const cutY = (1 - CFG.cardHeight / glide.s) * trim * glide.height / 2;
    hero.style.transform = z > 0 ? `scale(${scale})` : `translateZ(0) scale(${scale})`;
    hero.style.willChange = z > 0 ? 'auto' : '';    // lets the browser redraw sharply while zooming
    hero.style.clipPath = `inset(${cutY}px ${cutX}px)`;
    frame.style.inset = `${cutY}px ${cutX}px`;

    // frame: soft grey mat first, thinner and whiter as the card gets small
    const edge = range(shrink, 0, .08), late = range(shrink, .6, 1);
    const t = edge * (10 - 4 * late) / scale / 20;      // bar thickness as a fraction of 20px
    bars.forEach((b, i) => b.style.transform = i < 2 ? `scaleY(${t})` : `scaleX(${t})`);
    frame.style.opacity = edge * (.34 + .58 * late) * (1 - range(z, 0, .3));

    dim.style.opacity = .46 * range(shrink, .45, 1);

    // everything except the laptop un-animates
    exit.progress(range(shrink, .05, .82));

    // as the text leaves, the laptop glides to the middle of the card
    const centre = smooth(range(shrink, .4, 1));
    product.style.translate = `${glide.x * centre}px ${glide.y * centre}px`;
    product.style.scale = 1 + (glide.fit - 1) * centre;

    const turn = Math.round(smooth(range(shrink, .12, .92)) * 120) / 120;
    if (turn !== poseState.turn) { poseState.turn = turn; applyPose(); }

    zoom(z);
  }

  gsap.ticker.add(() => {
    const k = reduced ? 1 : 1 - Math.pow(1 - (window.smoother && matchMedia('(pointer: fine)').matches ? .45 : CFG.scrollSmoothing), gsap.ticker.deltaRatio());
    const next = current + (target - current) * k;
    if (Math.abs(next - current) < .00001) {
      if (camera.style.willChange === 'transform') { camera.style.willChange = 'auto'; rasterZ = 0; }   // sharpen once still
      return;
    }
    current = next; render(current);
  });

  addEventListener('scroll', readScroll, { passive: true });
  readScroll();
  const idler = $('#floater');
  let since = 0, resting = true;
  function idle(now){
    requestAnimationFrame(idle);
    if (!introDone || reduced) { since = 0; return; }
    since = since || now;
    const amp = smooth(clamp((now - since) / 1600)) * (1 - smooth(clamp(current / .06)));
    if (amp < .002) {
      if (!resting) { resting = true; idler.style.transform = idler.style.willChange = ''; }
      return;
    }
    resting = false;
    const t = (now - since) / 1000, wave = (period, shift) => amp * Math.sin(t * 2 * Math.PI / period + (shift || 0));
    idler.style.willChange = 'transform';
    idler.style.transform = `perspective(1400px) translateY(${(wave(5.5) * innerHeight * .012).toFixed(2)}px) rotateX(${(wave(7, 1.3) * 1.8).toFixed(3)}deg) rotateY(${(wave(9) * 3.2).toFixed(3)}deg) rotate(${(wave(8, 2.2) * .7).toFixed(3)}deg)`;
  }
  requestAnimationFrame(idle);
  addEventListener('resize', () => { measure(); readScroll(); render(current); });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  /* a live copy of the first page, pinned to the four corners of the screen */
  const holder = document.createElement('div'), floater = $('#floater');
  holder.innerHTML = '<div class="screenpage"><div class="screenhold"></div><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i></div>';
  var page = holder.firstChild;
  floater.appendChild(page);
  const hold = page.firstChild;
  hold.appendChild($('#after .toolkit').cloneNode(true));
  let PW = 0, PH = 0;
  function quadMatrix(w, h, [[x0, y0], [x1, y1], [x2, y2], [x3, y3]]){
    const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    const den = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / den, k = (dx1 * sy - sx * dy1) / den;
    return `matrix3d(${(x1 - x0 + g * x1) / w},${(y1 - y0 + g * y1) / w},0,${g / w},${(x3 - x0 + k * x3) / h},${(y3 - y0 + k * y3) / h},0,${k / h},0,0,1,0,${x0},${y0},0,1)`;
  }
  function placePage(){
    if (!PW) return;
    const [sw, sh] = drawLaptop.size, px = (glide.pw || product.offsetWidth) / sw;
    page.style.visibility = drawLaptop.inner ? 'inherit' : 'hidden';
    if (drawLaptop.inner) page.style.transform = quadMatrix(PW, PH, drawLaptop.quad.map(([x, y]) => [(x + sw / 2) * px, (y + sh / 2) * px]));
  }
  function sizePage(){
    const { screenW, W } = fitting();
    PW = screenW; PH = screenW * 598 / 960;
    Object.assign(page.style, { width: `${PW}px`, height: `${PH}px`, });
    page.style.setProperty('--rc', `${PW * 22 / 960}px`);
    Object.assign(hold.style, { width: `${W}px`, left: `${(PW - W) / 2}px` });
    placePage();
  }
  drawLaptop.after = placePage;
  spin = $("#after .wheel").animate([{ rotate: "0deg" }, { rotate: "-360deg" }], { duration: 90000, iterations: Infinity });
  spin.pause(); ghost = page.querySelector(".wheel");
  new IntersectionObserver(([e]) => { kitSeen = e.isIntersecting; wheelState(); }).observe($("#after .toolkit"));
  wheelState();
  applyPose();
  measure(); render(0);

  // wait for fonts so nothing jumps, but never longer than 1.2s
  reset(); root.classList.add('locked');
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(() => {
    play();
    if (reduced) tl.progress(1);        // reduced motion: skip to the hero (Replay still plays it)
  });
  });
}

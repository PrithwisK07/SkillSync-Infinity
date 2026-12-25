// @ts-nocheck
/* Team stage: hover cards on a WebGL canvas (2D fallback) and the member modal. */
import { TEAM as TEAM_DATA } from "@/data/team";
import { trackGlobalListeners } from "@/lib/dispose";

export function initTeam(): () => void {
  const TEAM = TEAM_DATA.filter((m) => m.name !== "Prithwis Karmakar").map((m) => ({ ...m }));   // the home team page lists four people
  return trackGlobalListeners(() => {

  /* fill in photo (data URI or file), bio and links {Instagram,LinkedIn,YouTube,Facebook} for each person */
  const sec = document.querySelector('#team'), hold = sec.querySelector('#tmTrack'), page = sec.querySelector('#tmPage');
  const list = sec.querySelector('#tmList'), cv = sec.querySelector('#tmCard'), rows = [...list.querySelectorAll('.tm-row')];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  /* cap colour, shirt colour, lettering on the cap */
  const LOOKS = [['#5b34e6','#1f1e1d','#fff'], ['#1f1e1d','#5b34e6','#fff'], ['#3a2390','#f6f7f1','#fff'], ['#6840ff','#0e1602','#fff'],
                 ['#0e1602','#c9b6fb','#fff'], ['#c9b6fb','#3a2390','#17161b'], ['#f6f7f1','#6840ff','#17161b']];
  let cw = 0, ch = 0, vw = 0, vh = 0, dpr = 1, art = [], gl = null, ctx = null, U = {}, tex = [], count = 0, built = false;

  /* ── the picture on each card ── */
  function figure(g, w, h, m, look){
    const [cap, shirt, ink] = look, cx = w / 2, hy = h * .56, rx = w * .2, ry = h * .15;
    const ball = (x, y, r, a, b, c) => { const f = g.createRadialGradient(x - r * .4, y - r * .5, r * .05, x, y, r * 1.35);
      f.addColorStop(0, a); f.addColorStop(.55, b); f.addColorStop(1, c); return f; };
    const oval = (x, y, a, b, fill) => { g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fillStyle = fill; g.fill(); };
    g.beginPath(); g.moveTo(w * .12, h); g.bezierCurveTo(w * .16, h * .82, w * .3, h * .775, w * .42, h * .76);
    g.lineTo(w * .58, h * .76); g.bezierCurveTo(w * .7, h * .775, w * .84, h * .82, w * .88, h); g.closePath();
    g.fillStyle = shirt; g.fill();
    const side = g.createLinearGradient(w * .12, 0, w * .88, 0);
    side.addColorStop(0, 'rgba(255,255,255,.2)'); side.addColorStop(.45, 'rgba(255,255,255,0)'); side.addColorStop(1, 'rgba(0,0,0,.34)');
    g.fillStyle = side; g.fill();
    const neck = g.createLinearGradient(w * .43, 0, w * .57, 0);
    neck.addColorStop(0, '#e9e4dc'); neck.addColorStop(.4, '#ddd7ce'); neck.addColorStop(1, '#a9a199');
    g.fillStyle = neck; g.fillRect(w * .435, hy + ry * .55, w * .13, h * .79 - hy - ry * .55);
    oval(cx, h * .79, w * .065, h * .018, neck);
    oval(cx, hy + ry * .93, w * .075, h * .028, 'rgba(60,45,40,.22)');
    for (const s of [-1, 1]) oval(cx + s * rx * .99, hy + ry * .06, rx * .17, ry * .19, ball(cx + s * rx, hy, rx * .2, '#f6f2ec', '#d8d1c7', '#a79e94'));
    oval(cx, hy, rx, ry, ball(cx, hy, Math.max(rx, ry), '#fdfbf7', '#e2dcd2', '#aca399'));
    for (const s of [-1, 1]) { oval(cx + s * rx * .36, hy + ry * .04, w * .017, w * .02, '#1c1a1e'); oval(cx + s * rx * .36 - w * .005, hy + ry * .04 - w * .007, w * .005, w * .005, '#fff'); }
    oval(cx, hy + ry * .26, w * .022, h * .021, ball(cx, hy + ry * .26, w * .03, '#fbf7f1', '#d5cdc2', '#b6ada2'));
    g.beginPath(); g.arc(cx, hy + ry * .4, rx * .24, .22 * Math.PI, .78 * Math.PI); g.strokeStyle = '#6d625c'; g.lineWidth = w * .009; g.lineCap = 'round'; g.stroke();
    const by = hy - ry * .36;
    g.beginPath(); g.ellipse(cx, by, rx * 1.05, ry * .8, 0, Math.PI, 2 * Math.PI); g.closePath(); g.fillStyle = cap; g.fill();
    const dome = g.createRadialGradient(cx - rx * .45, by - ry * .6, 1, cx, by, rx * 1.3);
    dome.addColorStop(0, 'rgba(255,255,255,.32)'); dome.addColorStop(.6, 'rgba(255,255,255,0)'); dome.addColorStop(1, 'rgba(0,0,0,.28)');
    g.fillStyle = dome; g.fill();
    oval(cx, by + ry * .015, rx * 1.1, ry * .12, cap); oval(cx, by + ry * .015, rx * 1.1, ry * .12, 'rgba(0,0,0,.24)');
    g.fillStyle = ink; g.textAlign = 'center'; g.font = `600 ${w * .085}px "UM Sans", sans-serif`;
    g.fillText(m.name.split(' ').map(s => s[0]).join(''), cx, by - ry * .22);
    g.textAlign = 'left';
  }
  function paintCard(i){
    const m = TEAM[i], c = document.createElement('canvas');
    c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr);
    const g = c.getContext('2d'), w = cw, h = ch;
    g.scale(dpr, dpr);
    g.fillStyle = m.clayImg ? m.tone : '#a5f524'; g.fillRect(0, 0, w, h);
    if (m.clayImg) {                                  // the clay figure: its own colour fills the card, the picture sits low; its flat background matches the card colour, so no fade is needed
      const ci = m.clayImg, iw = w * 1.2, ih = iw * ci.height / ci.width, iy = h - ih;
      g.drawImage(ci, (w - iw) / 2, iy, iw, ih);
    } else if (m.img) {
      const s = Math.min(w / m.img.width, h * .74 / m.img.height), iw = m.img.width * s, ih = m.img.height * s;
      g.drawImage(m.img, (w - iw) / 2, h - ih, iw, ih);
    } else figure(g, w, h, m, LOOKS[i % LOOKS.length]);
    g.fillStyle = '#17161b';
    g.font = `600 ${w * .07}px "UM Sans", sans-serif`; g.fillText(m.name, w * .075, w * .13, w * .85);
    g.font = `500 ${w * .056}px "UM Sans", sans-serif`; g.fillText(m.role, w * .075, w * .23, w * .85);
    if (!m.img && !m.clayImg) { g.globalAlpha = .6; g.font = `500 ${w * .036}px "UM Sans", sans-serif`; g.fillText('Photo coming soon', w * .075, w * .31); g.globalAlpha = 1; }
    return c;
  }

  /* ── drawing: a finely divided sheet, bent in the vertex shader; the circle is made in the fragment shader ── */
  const VS = `attribute vec2 a; uniform vec2 size, canvas, vel; uniform mediump float time; varying vec2 v;
    void main(){
      vec2 uv = a * 1.12 - .06; v = uv;
      vec2 c = uv - .5, p = c * size;
      p.x -= vel.x * size.x * .2 * (4. * c.y * c.y - .35);
      p.y -= vel.y * size.y * .13 * (4. * c.x * c.x - .35);
      p.x += sin(uv.y * 4.6 + time * 1.7) * size.x * .007;
      p.y += sin(uv.x * 4.1 + time * 1.35) * size.x * .009;
      float r = vel.x * .13 - .018;
      p = mat2(cos(r), sin(r), -sin(r), cos(r)) * p;
      float z = (vel.x * c.x * .55 + vel.y * c.y * .35 - .05 * c.x) * size.x;
      p *= 1. / (1. - z / 900.);
      gl_Position = vec4(p.x / canvas.x * 2., -p.y / canvas.y * 2., 0., 1.);
    }`;
  const FS = `precision mediump float; uniform sampler2D pic; uniform float t, show, aspect, time; varying vec2 v;
    float inside(vec2 u){ vec2 e = smoothstep(vec2(-.002), vec2(.002), u) * smoothstep(vec2(-.002), vec2(.002), 1. - u); return e.x * e.y; }
    void main(){
      /* one picture only: a liquid circle that opens into the card, and closes again before the next person */
      vec2 q = vec2(v.x - .5, (v.y - .52) * aspect);
      float d = length(q), e = t * t * (3. - 2. * t);
      float s = max((1. - e) * (1. - e), 1. - show);                 /* how liquid */
      float R = .98 * e * smoothstep(0., 1., show);                  /* .98 reaches every corner */
      float n = clamp(d / max(R, .001), 0., 1.);
      float turn = s * (1. - n) * (1. - n) * 2.4;
      vec2 k = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q;
      k *= mix(1., .42 + .85 * n * n * n, s);
      k += s * .055 * vec2(sin(k.y * 17. + t * 9. + time * 2.), sin(k.x * 14. - t * 7. + time * 1.6));
      vec2 u = clamp(vec2(k.x + .5, k.y / aspect + .52), 0., 1.);
      float busy = step(R, .975);
      vec3 c = texture2D(pic, u).rgb * (1. - .22 * busy * smoothstep(.9, 1., n));
      float a = (1. - busy * smoothstep(R - .006, R + .002, d)) * inside(v) * min(1., show * 1.6);
      gl_FragColor = vec4(c * a, a);
    }`;

  function start3d(){
    gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: true });
    if (!gl) return false;
    const make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
    const v = make(gl.VERTEX_SHADER, VS), f = make(gl.FRAGMENT_SHADER, FS), pr = gl.createProgram();
    if (!v || !f) return false;
    gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return false; }
    gl.useProgram(pr);
    const NX = 28, NY = 40, pts = [];
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const a = x / NX, b = y / NY, c = (x + 1) / NX, d = (y + 1) / NY;
      pts.push(a, b, c, b, a, d, a, d, c, b, c, d);
    }
    count = pts.length / 2;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    const at = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['size','canvas','vel','time','aspect','pic','t','show']) U[n] = gl.getUniformLocation(pr, n);
    gl.uniform1i(U.pic, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }
  function upload(){
    tex.forEach(t => gl.deleteTexture(t));
    tex = art.map(img => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]])
        gl.texParameteri(gl.TEXTURE_2D, k, val);
      return t;
    });
  }
  function size(){
    const W = page.clientWidth, H = innerHeight;
    const h = Math.round(Math.min(clamp(W < 761 ? W * .66 : W * .27, 220, 430) * 1.42, H * .68)), w = Math.round(h / 1.42);
    if (w === cw && h === ch) return;
    cw = w; ch = h; vw = Math.round(cw * 1.7); vh = Math.round(ch * 1.4);
    dpr = Math.min(devicePixelRatio || 1, 2);
    cv.style.width = `${vw}px`; cv.style.height = `${vh}px`;
    cv.width = Math.round(vw * dpr); cv.height = Math.round(vh * dpr);
    art = TEAM.map((m, i) => paintCard(i));
    if (gl) { gl.viewport(0, 0, cv.width, cv.height); upload(); }
  }
  function build(){
    if (built) return;
    built = true;
    if (!start3d()) { gl = null; ctx = cv.getContext('2d'); }
    size();
    TEAM.forEach(m => { if (!m.clay) return; const im = new Image(); im.onload = () => { m.clayImg = im; cw = 0; size(); }; im.src = m.clay; });
    TEAM.forEach(m => { if (!m.photo) return; const im = new Image(); im.onload = () => { m.img = im; cw = 0; size(); if (typeof openIdx !== 'undefined' && openIdx >= 0 && !modal.hidden && TEAM[openIdx] === m) paintPic(openIdx); }; im.src = m.photo; });
  }

  /* ── state ── */
  let quiet = false, cur = -1, next = -1, t = 1, show = 0, goal = 0, x = 0, y = 0, vx = 0, vy = 0;
  let px = 0, py = 0, pin = null, raf = 0, last = 0, clock = 0;

  function aim(){
    const r = page.getBoundingClientRect(), W = page.clientWidth;
    const [ax, ay] = pin ? pin : [px - r.left, py - r.top];
    const low = 84 + ch / 2, high = Math.max(low, innerHeight - ch / 2 - 10);     // clear of the header, whole card in view
    return [clamp(ax, cw / 2 + 10, W - cw / 2 - 10), clamp(ay + r.top, low, high) - r.top];
  }
  function reveal(i, anchor){
    build();
    pin = anchor ? anchor() : null;
    const hidden = show < .05 || cur < 0;
    goal = 1;
    if (hidden) { cur = i; next = -1; t = still ? 1 : 0; show = 0; [x, y] = aim(); vx = vy = 0; }
    else if (still) { cur = i; next = -1; }
    else next = i === cur ? -1 : i;              // someone else: close first, then open as them
    run();
  }
  const hide = () => { if (goal) { goal = 0; next = -1; run(); } };
  function run(){ if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
  function frame(now){
    const dt = Math.min(.05, (now - (last || now - 16)) / 1000); last = now; clock += dt;
    const [tx, ty] = goal ? aim() : [x, y], k = still ? 1 : 1 - Math.exp(-dt * 7.5);
    const nx = x + (tx - x) * k, ny = y + (ty - y) * k;
    const ease = 1 - Math.exp(-dt * 9);
    vx += ((still ? 0 : clamp((nx - x) / dt / 1500, -1, 1)) - vx) * ease;
    vy += ((still ? 0 : clamp((ny - y) / dt / 1500, -1, 1)) - vy) * ease;
    x = nx; y = ny;
    if (next >= 0) { t -= dt / .24; if (t <= .2) { cur = next; next = -1; t = .2; } }
    else t = Math.min(1, t + dt / .56);
    show += (goal - show) * (still ? 1 : 1 - Math.exp(-dt * (goal ? 14 : 9)));
    if (goal && show > .999) show = 1;
    if (!goal && show < .02) { show = 0; cur = -1; cv.style.visibility = 'hidden'; raf = 0; return; }
    cv.style.visibility = 'visible';
    cv.style.transform = `translate3d(${(x - vw / 2).toFixed(1)}px,${(y - vh / 2).toFixed(1)}px,0)`;
    render();
    raf = requestAnimationFrame(frame);
  }
  function render(){
    if (cur < 0) return;
    if (gl) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindTexture(gl.TEXTURE_2D, tex[cur]);
      gl.uniform2f(U.size, cw, ch); gl.uniform2f(U.canvas, vw, vh);
      gl.uniform2f(U.vel, vx, vy); gl.uniform1f(U.time, still ? 0 : clock); gl.uniform1f(U.aspect, ch / cw);
      gl.uniform1f(U.t, t); gl.uniform1f(U.show, show);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    } else if (ctx) {                       // no 3D on this device: a flat card that fades and follows
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = show;
      ctx.drawImage(art[cur], (vw - cw) / 2 * dpr, (vh - ch) / 2 * dpr);
    }
  }

  /* ── input: pointer on desktop, tap on phones, focus from the keyboard ── */
  const besides = row => () => { const r = row.getBoundingClientRect(), p = page.getBoundingClientRect(); return [r.left - p.left + r.width * .74, r.top - p.top + r.height / 2]; };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { px = e.clientX; py = e.clientY; if (goal) pin = null; } }, { passive: true });
  rows.forEach((row, i) => {
    row.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; px = e.clientX; py = e.clientY; reveal(i); });
    row.addEventListener('click', e => openCard(i, row, e));
    row.addEventListener('focus', () => { if (!quiet && row.matches(':focus-visible')) reveal(i, besides(row)); });
    row.addEventListener('blur', () => { if (pin) hide(); });        // a mouse click must not close a hovered card
  });
  list.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  document.addEventListener('click', e => { if (!e.target.closest('.tm-row')) hide(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  addEventListener('resize', () => { if (built) { size(); hide(); } });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) (document.fonts ? document.fonts.ready : Promise.resolve()).then(build);
    else { goal = show = 0; cur = -1; cv.style.visibility = 'hidden'; }
  }, { rootMargin: '40% 0px' }).observe(page);

  /* ── the pop-up: grows out of the card (or the name) that was clicked ── */
  const modal = document.querySelector('#tmModal'), box = modal.querySelector('.tp-box'), pic = modal.querySelector('#tpPic');
  const socials = [...modal.querySelectorAll('#tpSocial a')].map(a => ({ a, name: a.title, company: a.href }));
  let opener = null, from = null, closing = false, openIdx = -1;
  function paintPic(i){
    const m = TEAM[i];
    const w = 400, h = 480;
    pic.width = w * 2; pic.height = h * 2;
    const g = pic.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = '#a5f524'; g.fillRect(0, 0, w, h);
    if (m.img) { const k = Math.max(w / m.img.width, h / m.img.height), dw = m.img.width * k, dh = m.img.height * k; g.drawImage(m.img, (w - dw) / 2, 0, dw, dh); }
    else { figure(g, w, h, m, LOOKS[i % LOOKS.length]); g.fillStyle = '#17161b'; g.textAlign = 'center'; g.font = '600 15px "UM Sans", sans-serif'; g.fillText('Photo coming soon', w / 2, 34); }
    pic.setAttribute('aria-label', m.img ? m.name : `Illustration standing in for ${m.name}`);
  }
  const freeze = v => {
    document.documentElement.classList.toggle('held', v);
    document.querySelectorAll('#after,.track,#nav').forEach(el => el.inert = v);
  };
  const flip = () => {                                    // transform that lays the pop-up over where it came from
    const b = box.getBoundingClientRect();
    return `translate(${from.left - b.left}px,${from.top - b.top}px) scale(${from.width / b.width},${from.height / b.height})`;
  };
  function openCard(i, row, e){
    if (!modal.hidden) return;
    build();
    const m = TEAM[i], r = row.getBoundingClientRect(), pg = page.getBoundingClientRect();
    from = show > .5 && e.detail ? { left: pg.left + x - cw / 2, top: pg.top + y - ch / 2, width: cw, height: ch } : r;
    opener = row;
    goal = show = 0; cur = next = -1; cv.style.visibility = 'hidden';
    paintPic(i);
    openIdx = i;
    modal.querySelector('#tpName').textContent = m.name;
    modal.querySelector('#tpRole').textContent = m.role;
    modal.querySelector('#tpBio').textContent = m.bio || 'A short introduction is coming soon.';
    const own = Object.keys(m.links).length > 0;
    modal.querySelector('#tpFollow').textContent = own ? `Find ${m.name.split(' ')[0]} online` : 'Follow SkillSync Infinity';
    socials.forEach(({ a, name, company }) => {
      a.href = own ? m.links[name] || '' : company; a.hidden = own && !m.links[name];
      a.setAttribute('aria-label', `${own ? m.name : 'SkillSync Infinity'} on ${name}`);
    });
    modal.hidden = false; freeze(true);
    if (!still) box.animate([{ transform: flip(), opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
    box.offsetWidth; modal.classList.add('on');
    modal.querySelector('.tp-x').focus({ preventScroll: true });
  }
  async function closeCard(){
    if (modal.hidden || closing) return;
    closing = true; modal.classList.remove('on');
    if (!still) await box.animate([{ transform: 'none', opacity: 1 }, { transform: flip(), opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.65,0,.35,1)' }).finished;
    modal.hidden = true; freeze(false);
    quiet = true; opener.focus({ preventScroll: true }); quiet = false; closing = false;
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeCard(); });
  modal.addEventListener('wheel', e => { if (!e.target.closest('.tp-box')) e.preventDefault(); }, { passive: false });
  modal.setAttribute('data-lenis-prevent', '');
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });

  window.teamStage = { firstY: () => hold.getBoundingClientRect().top + scrollY + innerHeight * 1.02 };
  });
}

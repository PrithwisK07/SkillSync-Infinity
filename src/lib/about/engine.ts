// @ts-nocheck
/* About page behaviour, ported 1:1 from the original about.html script:
   typed headline, reveal-on-scroll, nav ink, marquee, pointer cursor, learning-framework card stack,
   team picture accordion, draggable commitments, insights, following eyes, layer hand-shake with the home page. */
import Lenis from "lenis";
import { TOOL_ICONS } from "@/data/tool-icons";
import { INSIGHTS } from "@/data/about-insights";
import { trackGlobalListeners } from "@/lib/dispose";

export function initAbout(): () => void {
  return trackGlobalListeners(() => {

  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  if (calm) document.documentElement.classList.add('calm');

  /* ── opened from the home page it sits in a sliding layer; opened on its own it links back ── */
  const framed = window.parent !== window;
  const go = (to, hash = '') => framed
    ? parent.postMessage({ type: 'nav:go', to, hash }, '*')
    : location.assign(to === 'home' ? '/' : '/' + to + (hash ? '#' + hash : ''));
  const leave = () => framed ? parent.postMessage({ type: 'about:close' }, '*') : location.assign('/');
  $('#home').onclick = leave;
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a');
    if (!a) return;
    if (a.dataset.go && !e.metaKey && !e.ctrlKey) { e.preventDefault(); a.dataset.go === 'home' ? leave() : go(a.dataset.go, a.dataset.hash || ''); return; }
    if (a.getAttribute('href') === '#top') { e.preventDefault(); toTop(false); return; }
    if (a.target === '_blank' && framed && e.isTrusted) {            // links that leave the site open from the page above, not from inside the frame
      try {
        const out = Object.assign(parent.document.createElement('a'), { href: a.href, target: '_blank', rel: 'noopener' });
        parent.document.body.append(out); e.preventDefault(); out.click(); out.remove();
      } catch {}
    }
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && framed) leave(); });

  /* ── smooth scrolling ── */
  let lenis = null;
  if (!calm) { lenis = new Lenis({ autoRaf: true, lerp: .1 }); }
  function toTop(instant) {
    if (lenis) lenis.scrollTo(0, instant ? { immediate: true } : { duration: 1.4 });
    else scrollTo({ top: 0, behavior: instant || calm ? 'instant' : 'smooth' });
  }

  /* ── hero: the line is typed out, then the picture opens next to the name ── */
  const lines = $$('.t');
  lines.forEach(el => {
    const text = el.dataset.t.toUpperCase(); el.textContent = '';
    text.split(' ').forEach((word, i) => {
      if (i) el.append(' ');
      const w = document.createElement('span'); w.className = 'w';
      [...word].forEach(ch => { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.append(c); });
      el.append(w);
    });
  });
  const caret = Object.assign(document.createElement('i'), { className: 'caret' }); caret.setAttribute('aria-hidden', 'true');
  const tile = $('.tile');
  let run = 0;
  async function intro() {
    const me = ++run;
    $$('.c').forEach(c => c.classList.remove('on')); tile.classList.remove('on');
    lines[0].prepend(caret);
    if (calm) { $$('.c').forEach(c => c.classList.add('on')); tile.classList.add('on'); lines[1].append(caret); return; }
    await wait(350);
    for (const [n, el] of lines.entries()) {
      if (n === 1) { tile.classList.add('on'); await wait(520); }
      const cs = $$('.c', el);
      for (const c of cs) {
        if (me !== run) return;
        c.classList.add('on');
        c.parentNode.insertBefore(caret, c.nextSibling || null);
        await wait(n ? 52 : 85);
      }
      if (me !== run) return;
    }
  }

  /* ── reveal as each piece scrolls into view ── */
  const reveal = $$('.rv,.gal figure');
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
  reveal.forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ── navigation ink + which layers are covered ── */
  const nav = $('#nav'), cardsec = $('#cardsec'), duo = $('#team-sec');
  let tick = 0;
  function onScroll() {
    tick = 0;
    const hit = document.elementsFromPoint(innerWidth / 2, 44).find(e => !e.closest('.nav,.cur'));
    nav.classList.toggle('light', !!hit?.closest('[data-dark]'));
    const covered = duo.getBoundingClientRect().top <= 0;
    cardsec.inert = covered;
    cardsec.style.visibility = covered ? 'hidden' : '';          // once covered it stays pinned behind later sections and would show at their rounded corners
  }
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();

  /* ── marquee: drifts on its own, pushed along by scrolling ── */
  const belt = $('#belt');
  if (!calm) {
    let x = 0, vel = 0, lastY = scrollY, running = false, seen = true;
    const frame = () => {
      if (!seen) { running = false; return; }
      const dy = scrollY - lastY; lastY = scrollY; vel = vel * .9 + dy * .12;
      x -= .8 + vel * .35;
      const w = belt.firstElementChild.offsetWidth;
      if (-x >= w) x += w; else if (x > 0) x -= w;
      belt.style.transform = `translate3d(${x}px,0,0)`;
      requestAnimationFrame(frame);
    };
    const start = () => { if (!running) { running = true; lastY = scrollY; requestAnimationFrame(frame); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) start(); }, { rootMargin: '20% 0px' }).observe($('.marq'));
    start();
  }

  /* ── the lime circle that follows the pointer ── */
  const cur = $('#cur');
  let tx = -200, ty = -200, px = -200, py = -200, ts = 0, ps = 0, raf = 0, label = '';
  function loop() {
    px += (tx - px) * .2; py += (ty - py) * .2; ps += (ts - ps) * .2;
    cur.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%) scale(${ps})`;
    cur.style.opacity = ps > .02 ? 1 : 0;
    raf = (Math.abs(tx - px) > .3 || Math.abs(ty - py) > .3 || Math.abs(ts - ps) > .004) ? requestAnimationFrame(loop) : 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  function follow(area, text) {
    if (!mouse) return;
    area.addEventListener('pointerenter', e => { cur.textContent = text; px = tx = e.clientX; py = ty = e.clientY; ts = 1; kick(); });
    area.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; kick(); });
    area.addEventListener('pointerleave', () => { ts = 0; kick(); });
    area.addEventListener('pointerdown', () => { ts = .86; kick(); });
    addEventListener('pointerup', () => { if (area.matches(':hover')) { ts = 1; kick(); } });
  }

  /* ── the learning framework: a stack of cards ── */
  const LOGO = '<svg viewBox="0 0 32 24" aria-hidden="true"><path d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>';
  const STEPS = [
    ['Strong foundations, real examples', 'Strong concepts through interactive sessions, real examples and hands-on exercises.'],
    ['Six live projects, real problems', 'Six live projects solving real business problems and building your portfolio.'],
    ['The tools professionals use daily', 'Training on the AI and marketing platforms professionals use every day.'],
    ['1-on-1 mentorship with practitioners', 'Regular 1-on-1 sessions with experienced practitioners for personal guidance.'],
    ['Learn with a motivated cohort', 'Collaborative projects and feedback sessions with a motivated cohort.'],
    ['Interview prep, portfolios, job leads', 'Interview prep, portfolio reviews, negotiation coaching and job leads.']
  ];
  const TI = TOOL_ICONS, ALL = Object.keys(TI);
  const lift = hex => { const n = parseInt(String(hex).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (.2126 * r + .7152 * g + .0722 * b) / 255 < .32 ? '#f5f5f7' : hex; };
  const SETS = [
    ['Python', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Excel', 'Git', 'Linux', 'Jupyter', 'pandas', 'NumPy', 'Notion', 'VS Code', 'Google Sheets', 'Arduino', 'Docker', 'Matplotlib', 'React'],
    ['Figma', 'Canva', 'Google Ads', 'Meta Ads', 'GA4', 'Mailchimp', 'Looker Studio', 'Power BI', 'Zapier', 'Google Tag Manager', 'Search Console', 'Trello', 'Jira', 'Miro', 'Firebase', 'MongoDB', 'Node.js', 'SQL'],
    ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Midjourney', 'LangChain', 'Zapier', 'ManyChat', 'CapCut', 'Canva Magic Studio', 'Notion', 'Figma', 'Google Ads', 'Meta Ads Manager', 'GA4', 'Mailchimp', 'Power BI', 'Excel'],
    ['Miro', 'Confluence', 'Jira', 'Trello', 'Lucidchart', 'FigJam', 'Google Forms', 'Notion', 'Git', 'GitHub Actions', 'VS Code', 'Postman', 'Jupyter', 'Python', 'Figma', 'Linux', 'Docker', 'Looker Studio'],
    ['Miro', 'FigJam', 'Trello', 'Jira', 'Notion', 'Google Sheets', 'Google Forms', 'Figma', 'Canva', 'Git', 'Confluence', 'Lucidchart', 'Looker Studio', 'Power BI', 'Excel', 'Python', 'Node.js', 'React'],
    ['LinkedIn Recruiter', 'HackerRank', 'LeetCode', 'Notion', 'Canva', 'Figma', 'Excel', 'Python', 'SQL', 'Power BI', 'Git', 'Google Sheets', 'GA4', 'Looker Studio', 'Jira', 'Trello', 'Docker', 'Meta Ads']
  ];
  function ringFor(k) {
    let names = SETS[k % SETS.length].filter(t => TI[t]);
    for (let i = 0; names.length < 18 && i < ALL.length; i++) if (!names.includes(ALL[i])) names.push(ALL[i]);
    names = names.slice(0, 18);
    return `<div class="ring" aria-hidden="true"><div class="wheel">${names.map((t, i) => {
      const o = TI[t];
      const g = o.m ? `<i style="background:${o.b};color:${o.c}">${esc(o.m)}</i>` : `<i><svg viewBox="${o.v}" fill="${lift(o.c)}"><path d="${o.d}"/></svg></i>`;
      return `<span class="rt" style="--k:${i};--step:${360 / 18}deg">${g}</span>`;
    }).join('')}</div></div>`;
  }
  const stack = $('#stack'), nextbtn = $('#nextbtn'), live = $('#live');
  const slides = STEPS.map(([title, text], i) => {
    const s = document.createElement('div');
    s.className = 'slide'; s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'slide'); s.setAttribute('aria-label', `${i + 1} of ${STEPS.length}`);
    s.innerHTML = `<div class="sl"><div class="sh"><div class="sleft"><div class="sbrand">${LOGO}<span>SkillSync</span><em>Our teaching approach</em></div><p class="sp">${esc(text)}</p></div>${ringFor(i)}</div><div class="sf"><h3>${esc(title)}</h3><b>${i + 1}/${STEPS.length}</b></div></div>`;
    stack.insertBefore(s, nextbtn); return s;
  });
  let at = 0;
  function paint() {
    slides.forEach((s, i) => { const o = (i - at + slides.length) % slides.length; s.dataset.o = o; s.inert = o !== 0; s.setAttribute('aria-hidden', o ? 'true' : 'false'); });
    live.textContent = `${at + 1} of ${slides.length}: ${STEPS[at][0]}`;
  }
  const step = d => { at = (at + d + slides.length) % slides.length; paint(); };
  stack.addEventListener('click', e => { if (e.target === nextbtn) return; step(1); });
  nextbtn.addEventListener('click', e => { e.stopPropagation(); step(1); });
  stack.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  paint(); follow(stack, 'Next');

  /* ── team: the picture under the pointer opens up ── */
  const tms = $$('.tm');
  const pick = t => tms.forEach(x => x.classList.toggle('on', x === t));
  tms.forEach(t => { t.addEventListener('pointerenter', () => pick(t)); t.addEventListener('focus', () => pick(t)); t.addEventListener('click', () => pick(t)); });

  /* ── commitments: drag sideways, with a progress line ── */
  const drag = $('#drag'), prog = $('#prog'), bar = prog.firstElementChild;
  function meter() {
    const max = drag.scrollWidth - drag.clientWidth, w = Math.min(1, drag.clientWidth / drag.scrollWidth) * 100;
    bar.style.setProperty('--w', w + '%'); bar.style.setProperty('--x', (max > 0 ? drag.scrollLeft / max * (100 - w) : 0) + '%');
  }
  drag.addEventListener('scroll', meter, { passive: true }); addEventListener('resize', meter); meter();
  let down = null, moved = 0;
  drag.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') return; down = { x: e.clientX, s: drag.scrollLeft }; moved = 0; drag.setPointerCapture(e.pointerId); });
  drag.addEventListener('pointermove', e => { if (!down) return; moved = e.clientX - down.x; drag.scrollLeft = down.s - moved; });
  const drop = () => { down = null; };
  drag.addEventListener('pointerup', drop); drag.addEventListener('pointercancel', drop);
  follow(drag, 'Drag');

  /* ── insights: the three latest journal pieces ── */
  const POSTS = INSIGHTS;
  $('#insrow').insertAdjacentHTML('beforeend', POSTS.map((p, i) => `<a class="post rv" style="--d:${(i + 1) * .08}s" href="/blog#${esc(p.slug)}" data-go="blog" data-hash="${esc(p.slug)}"><span class="im"><img src="/blog-images/t/${esc(p.img)}" alt="${esc(p.alt)}" width="640" height="427" loading="lazy" decoding="async"></span><h3>${esc(p.title)}</h3><p>${esc(p.cat)} &middot; ${p.min} min read<br>${esc(p.date)}</p></a>`).join(''));
  $$('#insrow .post').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ── the eyes follow the pointer ── */
  const eyes = $$('.eye');
  let watching = false;
  new IntersectionObserver(([e]) => { watching = e.isIntersecting; }, { threshold: .1 }).observe($('#cta'));
  addEventListener('pointermove', e => {
    if (!watching) return;
    eyes.forEach(el => {
      const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, m = Math.min(d, r.width * .24);
      el.style.setProperty('--px', dx / d * m + 'px'); el.style.setProperty('--py', dy / d * m + 'px');
    });
  }, { passive: true });
  if (!calm) (function blink() { setTimeout(() => { if (watching) { eyes.forEach(e => e.classList.add('blink')); setTimeout(() => eyes.forEach(e => e.classList.remove('blink')), 150); } blink(); }, 2600 + Math.random() * 3200); })();

  /* ── opening: the home page asks this page to start from the top each time ── */
  function opened() {
    toTop(true); at = 0; paint(); pick(tms[0]);
    reveal.forEach(el => { if (!el.closest('.hero')) return; el.classList.remove('in'); io?.unobserve(el); io?.observe(el); });
    setTimeout(intro, 620);
    $('#home').focus({ preventScroll: true });
  }
  let answered = false;
  addEventListener('message', e => {
    if (e.source !== parent) return;
    if (e.data?.type === 'about:open') { answered = true; opened(); }
    else if (e.data?.type === 'about:idle') answered = true;         // waiting, unseen, in its layer
  });
  if (framed) { parent.postMessage({ type: 'about:hello' }, '*'); setTimeout(() => { if (!answered) intro(); }, 900); }   // no answer: this page is the one being looked at
  else intro();
  addEventListener('load', onScroll);
  if (document.readyState === 'complete') onScroll();
  });
}

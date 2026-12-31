// @ts-nocheck
/* Courses page behaviour, ported 1:1 from the original courses.html script:
   hash router (library, course detail), flagship folders, weekend sprints, filters and search,
   pagination, enquiry links, layer hand-shake with the home page. */
import { COURSE_LINKS, COURSES_SOON } from "@/data/courses";
import { trackGlobalListeners } from "@/lib/dispose";
import { listenForBrochures, wireDetail } from "./detail";
import { C, CALL_ICON, CATS, TI, WA_ICON, art, ask, callUrl, card, detailHtml, reviewsHtml, esc, logo, short, wa } from "./template";

export function initCourses(): () => void {
  return trackGlobalListeners(() => {

  // all course content lives in courses-data.js; this file only draws it
  const L = COURSE_LINKS, SOON = COURSES_SOON;
  const view = document.querySelector('#view');
  const framed = window.parent !== window;                  // shown in a layer on the home page

  const TYPES = { program: 'Flagship programmes', long: '3-month courses', sprint: 'Weekend sprints' };
  const count = f => C.filter(f).length;

  /* ── library ── */
  let filter = '', type = '', query = '', sort = '';
  const words = q => q.toLowerCase().split(/\s+/).filter(Boolean);
  // every typed word has to appear somewhere; a hit in the title counts for more
  function score(c, q) {
    const t = c.title.toLowerCase();
    const all = `${t} ${c.tag} ${c.cat} ${c.tools.join(' ')} ${c.mods.map(m => m[0]).join(' ')}`.toLowerCase();
    let n = 0;
    for (const w of words(q)) {
      if (!all.includes(w)) return -1;
      n += t.startsWith(w) ? 5 : (' ' + t).includes(' ' + w) ? 4 : t.includes(w) ? 3 : c.tools.join(' ').toLowerCase().includes(w) ? 2 : 1;
    }
    return n;
  }
  const mark = (text, q) => {
    const w = words(q).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return w.length ? text.split(new RegExp(`(${w.join('|')})`, 'i')).map((part, i) => i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)).join('') : esc(text);
  };
  const MARQ = ['Python','ChatGPT','Claude','Excel','Power BI','Figma','Google Ads','GA4','Zapier','React','Node.js','MongoDB','Docker','Kubernetes','AWS','Git','Arduino','Raspberry Pi','Jupyter','pandas','NumPy','scikit-learn','Jira','Notion','Firebase','Kotlin','Linux','Wireshark','Terraform','Gemini','Postman','Android Studio'].filter(t => TI[t]);

  /* ── motion helpers ── */
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let leaving = null;
  // fade the current view out, change it while it is invisible, fade the new one in: no instant teleport
  function swap(update) {
    if (calm.matches || !view.animate) { update(); return; }
    leaving?.cancel();
    const out = leaving = view.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' });
    out.finished.then(() => {
      if (leaving !== out) return;
      update(); out.cancel(); leaving = null;
      view.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' });
    }).catch(() => {});
  }
  // 1 … 4 5 6 … 9 with Previous / Next
  function pager(pg, n) {
    if (n < 2) return '';
    const nums = [...new Set([1, n, pg - 1, pg, pg + 1])].filter(x => x >= 1 && x <= n).sort((a, b) => a - b);
    const btn = x => `<button type="button" data-p="${x}" aria-label="Page ${x}"${x === pg ? ' aria-current="page"' : ''}>${x}</button>`;
    let out = '', last = 0;
    for (const x of nums) {
      if (x - last === 2) out += btn(last + 1);                      // a single hidden page is shown, not hidden behind dots
      else if (x - last > 2) out += '<span class="gap" aria-hidden="true">…</span>';
      out += btn(x);
      last = x;
    }
    return `<button type="button" class="nav" data-p="${pg - 1}"${pg === 1 ? ' disabled' : ''}>← Previous</button>${out}<button type="button" class="nav" data-p="${pg + 1}"${pg === n ? ' disabled' : ''}>Next →</button>`;
  }

  function library() {
    const progs = C.filter(c => c.kind === 'program');
    const reviews = reviewsHtml('/courses', 'What learners say about SkillSync Infinity');
    view.innerHTML = `
    <section class="hero">
      <h1>Learn it live.<br><em>Build it for real</em></h1>
      <p class="sub">${C.length} courses taught live online by industry trainers, from 8-week programmes to weekend sprints. Every one ends with a project and a certificate.</p>
      <div class="btns"><button class="pill" type="button" id="browse">Browse courses</button><a class="pill ghost" href="${wa("Hi SkillSync Infinity, I'd like help choosing a course")}" target="_blank" rel="noopener">Ask us on WhatsApp</a></div>
      <div class="folds" id="programmes">${progs.map((c, k) => `<div class="fold f${k + 1}"><a class="fold-link" href="/course/${c.slug}" data-hash="${c.slug}" aria-label="${esc(c.title)}: view course"></a><span class="fold-in"><span class="fold-card"><span class="fold-art">${art(c)}</span>
        <span class="fold-info"><span class="fold-d">${esc(c.proj || (c.facts && c.facts[0]) || c.tag)}</span><span class="fold-btns"><a class="fb pri" href="/course/${c.slug}" data-hash="${c.slug}">View course</a><a class="fb sec" href="${ask(c)}" target="_blank" rel="noopener">Enquire</a></span></span></span>
        <span class="fold-body"><span class="fold-top"><b class="fold-n">0${k + 1}</b><svg class="fold-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>
          <span class="fold-txt"><small>${esc(c.badge)} · ${esc(c.hours)}</small><b>${esc(c.title)}</b>${c.slug === 'digital-marketing-ai' ? '<em class="fold-pills"><i>PFP Model Available</i><i>Job Assistance Included</i></em>' : ''}<span>${esc(c.tag)}</span></span></span></span></div>`).join('')}</div>
      <div class="flagnote" aria-hidden="true"><svg viewBox="0 0 80 84" focusable="false"><path class="tail" d="M60 80C72 54 18 54 30 14"/><path class="head" d="M16 28 30 11 43 27"/></svg><p>These are our flagship programmes</p></div>
      <div class="stripe"><span>Live online</span><span>Industry trainers</span><span>Certificate with a unique ID</span><span>Weekend sprints from ₹4,099</span></div>
      <div class="marq" aria-label="Tools you will use on the courses"><div class="mtrack">${[0, 1].map(k => MARQ.map(t => `<span class="mt"${k ? ' aria-hidden="true"' : ''}>${logo(t)}${esc(t)}</span>`).join('')).join('')}</div></div>
    </section>
    <section class="all" id="all"><div class="wrap">
      <header><h2>All courses</h2>
        <div class="finder">
          <input class="search" id="q" type="search" placeholder="Search by course, topic or tool" aria-label="Search courses" autocomplete="off"
            role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="suggest" value="${esc(query)}">
          <ul class="suggest" id="suggest" role="listbox" aria-label="Suggestions" hidden></ul>
        </div>
      </header>
      <div class="chips" id="chips">${[{ n: '' }, ...CATS].map(t => `<button type="button" data-c="${esc(t.n)}">${t.n ? esc(t.s) : 'All'}<i></i></button>`).join('')}</div>
      <div class="filters">
        <label>Type <select id="type"><option value="">All types</option>${Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        <label>Sort by <select id="sort"><option value="">Featured order</option><option value="az">A to Z</option><option value="fee">Fee, low to high</option></select></label>
        <button type="button" class="reset" id="reset" hidden>Clear filters</button>
        <span class="count" id="count" role="status"></span>
      </div>
      <div class="grid" id="grid"></div><p class="empty" id="empty" hidden>No courses match. Try another word, or clear the filters.</p>
      <nav class="pgn" id="pages" aria-label="Pagination" hidden></nav>
    </div></section>
    ${reviews ? `<section class="reviews"><div class="wrap">${reviews}</div></section>` : ''}
    ${SOON.length ? `<section class="soon"><div class="wrap"><div class="blockhead"><h2>Coming soon</h2><p>Join the waitlist and we will message you early-bird pricing before the batch opens.</p></div>
      <div class="two">${SOON.map(s => `<div class="sc"><div><span class="badge">Waitlist</span><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></div><a class="pill purple" href="${wa(`Hi SkillSync Infinity, please add me to the waitlist for ${s.title}`)}" target="_blank" rel="noopener">Join the waitlist</a></div>`).join('')}</div></div></section>` : ''}
    <div class="wrap"><section class="cta"><div><h2>Not sure where to <em>start?</em></h2><p>Talk to a founder for 15 minutes. We will look at your goals and tell you honestly which course fits, or whether you need one at all.</p></div>
      <div class="acts"><a class="pill lime wide" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a slot</a><a class="pill outline wide" href="${wa("Hi SkillSync Infinity, I'd like help choosing a course")}" target="_blank" rel="noopener">${WA_ICON}Chat on WhatsApp</a></div></section></div>`;

    const $ = id => document.getElementById(id);
    const input = $('q'), box = $('suggest');
    $('type').value = type; $('sort').value = sort;
    const PER = 12; let pg = 1, ran = false;
    const list = keep => {
      window.ddSync && ddSync();
      const q = query.trim();
      const base = C.map(c => ({ c, n: score(c, q) })).filter(x => x.n >= 0 && (!type || x.c.kind === type));
      const found = base.filter(x => !filter || x.c.cat === filter);
      const by = { az: (x, y) => x.c.title.localeCompare(y.c.title), fee: (x, y) => x.c.feeNum - y.c.feeNum || x.c.i - y.c.i };
      found.sort(by[sort] || ((x, y) => (q ? y.n - x.n : 0) || x.c.i - y.c.i));
      if (!keep) pg = 1;
      const pages = Math.max(1, Math.ceil(found.length / PER)); pg = Math.min(pg, pages);
      const shown = found.slice((pg - 1) * PER, pg * PER);
      $('grid').innerHTML = shown.map(x => card(x.c)).join('');
      if (ran && !calm.matches) $('grid').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      ran = true;
      $('pages').innerHTML = pager(pg, pages); $('pages').hidden = pages < 2;
      $('empty').hidden = found.length > 0;
      $('count').textContent = pages > 1 ? `Showing ${(pg - 1) * PER + 1}–${(pg - 1) * PER + shown.length} of ${found.length} courses` : `Showing ${found.length} of ${C.length} courses`;
      $('sort').options[0].textContent = q ? 'Best match' : 'Featured order';
      $('reset').hidden = !(q || filter || type || sort);
      document.querySelectorAll('#chips button').forEach(b => {
        b.setAttribute('aria-pressed', b.dataset.c === filter);
        b.querySelector('i').textContent = base.filter(x => !b.dataset.c || x.c.cat === b.dataset.c).length;
      });
    };

    /* suggestions under the search box */
    let items = [], at = -1;
    const close = () => { box.hidden = true; at = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
    const suggest = () => {
      const q = input.value.trim();
      const topics = CATS.filter(t => !q || words(q).every(w => t.n.toLowerCase().includes(w)));
      const found = q ? C.map(c => ({ c, n: score(c, q) })).filter(x => x.n >= 0).sort((x, y) => y.n - x.n).slice(0, 6).map(x => x.c) : C.slice(0, 3);
      items = [...topics.map(t => ({ topic: t })), ...found.map(c => ({ course: c }))];
      at = -1; input.removeAttribute('aria-activedescendant');
      const option = (i, title, note) => `<li role="option" id="s${i}" data-i="${i}" aria-selected="false"><b>${title}</b><small>${note}</small></li>`;
      const head = t => `<li class="head" role="presentation">${t}</li>`;
      box.innerHTML = (topics.length ? head('Topics') + topics.map((t, i) => option(i, mark(t.n, q), `${count(c => c.cat === t.n)} ${count(c => c.cat === t.n) === 1 ? 'course' : 'courses'}`)).join('') : '')
        + (found.length ? head(q ? 'Courses' : 'Start here') + found.map((c, i) => option(topics.length + i, mark(c.title, q), `${short(c.cat)} · ${c.hours}`)).join('') : '')
        + (items.length ? '' : head('No suggestions. Try another word.'));
      box.hidden = false; box.scrollTop = 0; input.setAttribute('aria-expanded', 'true');
    };
    const point = i => {
      at = i;
      box.querySelectorAll('[role=option]').forEach(li => li.setAttribute('aria-selected', +li.dataset.i === at));
      const li = box.querySelector(`#s${at}`);
      if (li) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }
    };
    const choose = item => {
      close();
      if (item.course) { if (framed) location.hash = item.course.slug; else location.assign('/course/' + item.course.slug); }
      else { filter = item.topic.n; query = input.value = ''; list(); }
    };
    input.oninput = () => { query = input.value; list(); suggest(); };
    input.onfocus = suggest;
    input.onclick = () => { if (box.hidden) suggest(); };
    input.onblur = close;
    input.onkeydown = e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (box.hidden) suggest();
        if (items.length) point(e.key === 'ArrowDown' ? (at + 1) % items.length : (at <= 0 ? items.length : at) - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (at >= 0 && !box.hidden) choose(items[at]); else close();
      } else if (e.key === 'Escape' && !box.hidden) {
        e.preventDefault(); e.stopPropagation(); close();      // closes the list, not the whole page
      }
    };
    box.onmousedown = e => e.preventDefault();
    box.onclick = e => { const li = e.target.closest('[role=option]'); if (li) choose(items[+li.dataset.i]); };
    $('chips').onclick = e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.c; list(); } };
    $('type').onchange = e => { type = e.target.value; list(); };
    $('sort').onchange = e => { sort = e.target.value; list(); };
    $('reset').onclick = () => { filter = query = type = sort = input.value = ''; $('type').value = $('sort').value = ''; list(); };
    $('pages').onclick = e => {
      const b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
      pg = +b.dataset.p; list(true);
      $('all').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });       // glide back to the top of the list
      $('grid').querySelector('a')?.focus({ preventScroll: true });
    };
    $('browse').onclick = () => $('all').scrollIntoView();
    const folds = [...view.querySelectorAll('.fold')];
    folds.forEach(f => f.addEventListener('click', e => {
      if (!matchMedia('(hover:none)').matches || e.target.closest('.fb') || f.classList.contains('open')) return;
      e.preventDefault(); folds.forEach(x => x.classList.toggle('open', x === f));
    }));
    list();
  }

  /* ── routing: #slug is a course; #topic/<name>, #programmes, #sprints, #all open the library ── */
  function route(smooth) {
    const h = decodeURIComponent(location.hash.slice(1));
    const c = C.find(x => x.slug === h);
    view.className = '';
    if (c) { view.className = 'has-dock'; view.innerHTML = detailHtml(c).replaceAll('href="/courses#', 'href="#'); wireDetail(view); document.title = c.title + ' | SkillSync Infinity Courses'; scrollTo({ top: 0, behavior: 'instant' }); return; }
    let to = '';
    filter = ''; type = ''; query = ''; sort = '';
    if (h.startsWith('topic/')) { const t = CATS.find(x => x.k === h.slice(6)); filter = t ? t.n : ''; to = 'all'; }
    else if (h === 'sprints') { type = 'sprint'; to = 'all'; }
    else if (h === 'programmes' || h === 'all') to = h;
    library(); document.title = 'SkillSync Infinity Courses';
    scrollTo({ top: 0, behavior: 'instant' });
    if (to) {
      if (smooth && !calm.matches) requestAnimationFrame(() => document.getElementById(to).scrollIntoView({ behavior: 'smooth' }));
      else document.getElementById(to).scrollIntoView({ behavior: 'instant' });
    }
  }
  addEventListener('hashchange', () => swap(() => route(true)));
  listenForBrochures(L.whatsapp);

  /* ── opened from the home page it sits in a sliding layer; opened on its own it links back ── */
  const leave = () => framed ? parent.postMessage({ type: 'courses:close' }, '*') : location.assign('/');
  document.querySelector('#home').onclick = leave;
  // cards link to the course's own page; inside the layer they open the course right here instead
  addEventListener('click', e => {
    const a = e.target.closest?.('a[data-hash]');
    if (!a || !framed || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); location.hash = a.dataset.hash;
  });
  addEventListener('click', e => {
    const a = e.target.closest?.('a[target="_blank"]');
    if (!a || !framed || !e.isTrusted) return;
    try {
      const out = Object.assign(parent.document.createElement('a'), { href: a.href, target: '_blank', rel: 'noopener' });
      parent.document.body.append(out); e.preventDefault(); e.stopImmediatePropagation(); out.click(); out.remove();
    } catch {}                                            // different origin: leave the link as it is
  }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && framed) leave(); });
  addEventListener('message', e => {
    if (e.source !== parent || e.data?.type !== 'courses:open') return;
    const to = e.data.hash ? '#' + e.data.hash : '#library';
    if (location.hash !== to) location.replace(to); else route();
    document.querySelector('#home').focus({ preventScroll: true });
  });
  route();
  });
}

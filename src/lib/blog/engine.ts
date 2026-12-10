// @ts-nocheck
/* Journal (blog) page behaviour, ported 1:1 from the original blog.html script:
   hash router (library, article, reading page), search with suggestions, topic chips, filters,
   pagination, drawn cover art, thumbnails warm-up, cross-fade between views, layer hand-shake. */
import { ARTICLES } from "@/data/articles";
import { CATS, PHOTOS, POSTS as POST_DATA } from "@/data/journal";
import { trackGlobalListeners } from "@/lib/dispose";

export function initBlog(): () => void {
  // the router decorates each post with an id and its position within its category
  const POSTS = POST_DATA.map((p) => ({ ...p }));
  return trackGlobalListeners(() => {

  // each article's full text lives in articles.js; this file only holds titles and summaries
  const key = c => c.toLowerCase().replace(/\s+/g, '-');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const view = document.querySelector('#view');

  /* ── cover art, drawn per article until photos are added ── */
  // ground, main shape, accent, backdrop circle
  const TONES = {
    'Careers': null,
    'AI tools': ['#17161b', '#8f73ff', '#dff562', '#2a2930'],
    'Performance marketing': ['#f4f2ec', '#5b34e6', '#17161b', '#e8e5dc'],
    'Entrepreneurship': ['#123a2b', '#a5ff5a', '#efe9dc', '#2c6b4c']
  };
  const CAREER_TONES = [
    ['#f4f2ec', '#5b34e6', '#c9e83c', '#e8e5dc'],
    ['#f1f9c4', '#17161b', '#5b34e6', '#e6f49b'],
    ['#17161b', '#f4f2ec', '#dff562', '#2a2930'],
    ['#f0ecff', '#7c5cf0', '#17161b', '#e2dbff']
  ];
  // real photos (public/blog-images/, see data/journal.ts), one per article; an article without one falls back to the drawn art below
  function art(p, mode){
    const ph = PHOTOS[p.slug];
    if (ph) {                                    // cards use a small thumbnail; covers use the full photo; the hero loads first
      const big = mode === 'big', first = mode === 'eager';
      return `<img class="art" src="/blog-images/${big ? '' : 't/'}${ph[0]}" alt="${esc(ph[1])}" decoding="async" ${big || first ? 'fetchpriority="high"' : 'loading="lazy"'} onload="this.classList.add('ld')">`;
    }
    return artDrawn(p);
  }
  function artDrawn(p){
    const n = p.id, k = p.nth, x = 90 + (n * 47) % 220, v = n % 3;
    const careers = p.cat === 'Careers';
    const [bg, a, b, c] = careers ? CAREER_TONES[(k + (k >> 2)) % 4] : TONES[p.cat];
    let s = `<rect width="400" height="260" fill="${bg}"/><circle cx="${(n * 83) % 400}" cy="${(n * 29) % 120}" r="${70 + n % 5 * 12}" fill="${c}" opacity=".55"/>`;
    if (careers && k % 4 === 0) for (let i = 0; i < 5; i++) s += `<rect x="${36 + i * 68}" y="${200 - i * (22 + v * 6)}" width="56" height="${80 + i * 30}" rx="10" fill="${i === 4 ? b : a}" opacity="${i === 4 ? 1 : .35 + i * .15}"/>`;
    else if (careers && k % 4 === 1) { for (let i = 4; i > 0; i--) s += `<circle cx="200" cy="270" r="${i * 52}" fill="none" stroke="${a}" stroke-width="18" opacity="${1.1 - i * .18}"/>`; s += `<circle cx="${130 + v * 70}" cy="${74 + v * 8}" r="24" fill="${b}"/>`; }
    else if (careers && k % 4 === 2) { s += `<path d="M40 214L130 170L220 ${150 - v * 14}L350 62" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 16"/>`; [[40, 214], [130, 170], [220, 150 - v * 14]].forEach(([cx, cy]) => s += `<circle cx="${cx}" cy="${cy}" r="17" fill="${a}"/>`); s += `<circle cx="350" cy="62" r="34" fill="${b}"/>`; }
    else if (careers) { for (let i = 0; i < 3; i++) s += `<rect x="${70 + i * 34}" y="${150 - i * 48}" width="${210 + v * 14}" height="62" rx="31" fill="${i === 2 ? b : a}" opacity="${i === 2 ? 1 : .45 + i * .3}"/>`; }
    else if (p.cat === 'AI tools') { for (let i = 1; i < 4; i++) s += `<ellipse cx="200" cy="130" rx="${i * 52}" ry="${i * 28}" fill="none" stroke="${a}" stroke-width="3" transform="rotate(${n * 17 + i * 12} 200 130)"/>`; s += `<path d="M200 84l12 34 34 12-34 12-12 34-12-34-34-12 34-12Z" fill="${b}"/>`; }
    else if (p.cat === 'Performance marketing') s += `<path d="M20 ${215 - v * 8}C90 200 ${x - 40} 120 ${x} 150S300 120 380 ${50 + v * 14}" fill="none" stroke="${a}" stroke-width="14" stroke-linecap="round"/><circle cx="380" cy="${50 + v * 14}" r="17" fill="${b}"/><rect x="36" y="38" width="130" height="44" rx="22" fill="${c}"/><circle cx="60" cy="60" r="10" fill="${a}"/><rect x="80" y="55" width="64" height="10" rx="5" fill="${b}" opacity=".5"/>`;
    else s += `<rect x="${x - 60}" y="120" width="86" height="86" rx="14" fill="${a}"/><rect x="${x + 34}" y="76" width="86" height="130" rx="14" fill="${b}"/><circle cx="${x - 17}" cy="76" r="30" fill="${c}"/>`;
    return `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  }
  const seen = {};
  POSTS.forEach((p, i) => { p.id = i + 1; p.nth = seen[p.cat] = (seen[p.cat] ?? -1) + 1; });

  const meta = p => `<span class="meta">${p.cat} · ${p.date} · ${p.min} min read</span>`;
  const card = (p, cls = '') => `<a class="post ${cls}" href="#${p.slug}"><span class="pic">${art(p, cls === 'big' ? 'big' : '')}</span>${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.sum)}</p></a>`;

  /* ── library ── */
  let filter = '', query = '', time = '', sort = '';
  const TIMES = { short: m => m <= 5, mid: m => m === 6 || m === 7, long: m => m >= 8 };
  const words = q => q.toLowerCase().split(/\s+/).filter(Boolean);
  // every typed word has to appear somewhere; hits in the title count for more
  function score(p, q){
    const t = p.title.toLowerCase(), all = `${t} ${p.sum} ${p.cat}`.toLowerCase();
    let n = 0;
    for (const w of words(q)) {
      if (!all.includes(w)) return -1;
      n += t.startsWith(w) ? 4 : (' ' + t).includes(' ' + w) ? 3 : t.includes(w) ? 2 : 1;
    }
    return n;
  }
  const mark = (text, q) => {
    const w = words(q).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return w.length ? text.split(new RegExp(`(${w.join('|')})`, 'i')).map((part, i) => i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)).join('') : esc(text);
  };
  /* ── motion helpers ── */
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let leaving = null;
  // fade the current view out, change it while it is invisible, fade the new one in: no instant teleport
  function swap(update){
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
  function pager(pg, n){
    if (n < 2) return '';
    const nums = [...new Set([1, n, pg - 1, pg, pg + 1])].filter(x => x >= 1 && x <= n).sort((a, b) => a - b);
    let out = '', last = 0;
    const btn = x => `<button type="button" data-p="${x}" aria-label="Page ${x}"${x === pg ? ' aria-current="page"' : ''}>${x}</button>`;
    for (const x of nums) {
      if (x - last === 2) out += btn(last + 1);                      // a single hidden page is shown, not hidden behind dots
      else if (x - last > 2) out += '<span class="gap" aria-hidden="true">…</span>';
      out += btn(x);
      last = x;
    }
    return `<button type="button" class="nav" data-p="${pg - 1}"${pg === 1 ? ' disabled' : ''}>← Previous</button>${out}<button type="button" class="nav" data-p="${pg + 1}"${pg === n ? ' disabled' : ''}>Next →</button>`;
  }
  // fetch card thumbnails ahead of the scroll, a few at a time, so they are already cached when a card comes into view
  const warmed = new Set(), held = [];
  function warm(posts){
    const todo = posts.map(p => PHOTOS[p.slug] && '/blog-images/t/' + PHOTOS[p.slug][0]).filter(u => u && !warmed.has(u));
    const go = () => { todo.splice(0, 4).forEach(u => { warmed.add(u); const i = new Image(); i.decoding = 'async'; i.src = u; held.push(i); }); if (todo.length) setTimeout(go, 100); };
    go();
  }

  function library(){
    const [a] = POSTS;
    view.innerHTML = `
    <section class="hero">
      <h1>Ideas worth<br><em>putting to work</em></h1>
      <p class="sub">Practical reading on careers, AI tools, performance marketing and building a business.</p>
      <button class="pill" type="button" id="start">Start reading</button>
      <p class="note">${POSTS.length} articles from the SkillSync Infinity blog</p>
      <div class="folds">${[POSTS[0], POSTS[13], POSTS[15]].map((p, k) => `<a class="fold f${k + 1}" href="#${p.slug}"><span class="fold-in"><span class="fold-art">${art(p, 'eager')}</span>
        <span class="fold-body"><span class="fold-top"><b class="fold-n">0${k + 1}</b><svg class="fold-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>
          <span class="fold-txt"><small>${p.cat} · ${p.min} min read</small><b>${esc(p.title)}</b><span>${esc(p.sum)}</span></span></span></span></a>`).join('')}</div>
    </section>
    <section class="all" id="all"><div class="wrap">
      <header><h2>All articles</h2>
        <div class="finder">
          <input class="search" id="q" type="search" placeholder="Search by topic, city or tool" aria-label="Search articles" autocomplete="off"
            role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="suggest" value="${esc(query)}">
          <ul class="suggest" id="suggest" role="listbox" aria-label="Suggestions" hidden></ul>
        </div>
      </header>
      <div class="chips" id="chips">${['', ...CATS].map(c => `<button type="button" data-c="${c}">${c || 'All'}<i></i></button>`).join('')}</div>
      <div class="filters">
        <label>Read time <select id="time"><option value="">Any length</option><option value="short">5 min or less</option><option value="mid">6 to 7 min</option><option value="long">8 min or more</option></select></label>
        <label>Sort by <select id="sort"><option value="">Best match</option><option value="new">Newest first</option><option value="old">Oldest first</option><option value="quick">Shortest read</option></select></label>
        <button type="button" class="reset" id="reset" hidden>Clear filters</button>
        <span class="count" id="count" role="status"></span>
      </div>
      <div class="grid" id="grid"></div><p class="empty" id="empty" hidden>No articles match. Try another word, or clear the filters.</p>
      <nav class="pgn" id="pages" aria-label="Pagination" hidden></nav>
    </div></section>`;
    const $ = id => document.getElementById(id);
    const input = $('q'), box = $('suggest');
    $('time').value = time; $('sort').value = sort;
    const PER = 9; let pg = 1, ran = false;
    const list = keep => {
      window.ddSync && ddSync();
      const q = query.trim();
      const base = POSTS.map(p => ({ p, n: score(p, q) })).filter(x => x.n >= 0 && (!time || TIMES[time](x.p.min)));
      const found = base.filter(x => !filter || x.p.cat === filter);
      const when = x => Date.parse(x.p.date);
      const by = { new: (x, y) => when(y) - when(x), old: (x, y) => when(x) - when(y), quick: (x, y) => x.p.min - y.p.min };
      found.sort(by[sort] || ((x, y) => y.n - x.n));
      if (!keep) pg = 1;
      const pages = Math.max(1, Math.ceil(found.length / PER)); pg = Math.min(pg, pages);
      const shown = found.slice((pg - 1) * PER, pg * PER);
      $('grid').innerHTML = shown.map(x => card(x.p)).join('');
      if (ran && !calm.matches) $('grid').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      ran = true;
      warm(shown.map(x => x.p));
      $('pages').innerHTML = pager(pg, pages); $('pages').hidden = pages < 2;
      $('empty').hidden = found.length > 0;
      $('count').textContent = pages > 1 ? `Showing ${(pg - 1) * PER + 1}–${(pg - 1) * PER + shown.length} of ${found.length} articles` : `Showing ${found.length} of ${POSTS.length} articles`;
      $('sort').options[0].textContent = q ? 'Best match' : 'Featured order';
      $('reset').hidden = !(q || filter || time || sort);
      document.querySelectorAll('#chips button').forEach(b => {
        b.setAttribute('aria-pressed', b.dataset.c === filter);
        b.querySelector('i').textContent = base.filter(x => !b.dataset.c || x.p.cat === b.dataset.c).length;
      });
    };

    /* suggestions under the search box */
    let items = [], at = -1;
    const close = () => { box.hidden = true; at = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); };
    const suggest = () => {
      const q = input.value.trim();
      const topics = CATS.filter(c => !q || words(q).every(w => c.toLowerCase().includes(w)));
      const posts = q ? POSTS.map(p => ({ p, n: score(p, q) })).filter(x => x.n >= 0).sort((x, y) => y.n - x.n).slice(0, 6).map(x => x.p) : POSTS.slice(0, 3);
      items = [...topics.map(c => ({ topic: c })), ...posts.map(p => ({ post: p }))];
      at = -1; input.removeAttribute('aria-activedescendant');
      const option = (i, title, note) => `<li role="option" id="s${i}" data-i="${i}" aria-selected="false"><b>${title}</b><small>${note}</small></li>`;
      const head = t => `<li class="head" role="presentation">${t}</li>`;
      box.innerHTML = (topics.length ? head('Topics') + topics.map((c, i) => option(i, mark(c, q), `${POSTS.filter(p => p.cat === c).length} articles`)).join('') : '')
        + (posts.length ? head(q ? 'Articles' : 'Latest articles') + posts.map((p, i) => option(topics.length + i, mark(p.title, q), `${p.cat} · ${p.min} min read`)).join('') : '')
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
      if (item.post) location.hash = item.post.slug;
      else { filter = item.topic; query = input.value = ''; list(); }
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
        e.preventDefault(); e.stopPropagation(); close();      // closes the list, not the whole blog
      }
    };
    box.onmousedown = e => e.preventDefault();                 // keeps focus in the field while picking
    box.onclick = e => { const li = e.target.closest('[role=option]'); if (li) choose(items[+li.dataset.i]); };

    $('chips').onclick = e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.c; list(); } };
    $('time').onchange = e => { time = e.target.value; list(); };
    $('sort').onchange = e => { sort = e.target.value; list(); };
    $('reset').onclick = () => { filter = query = time = sort = input.value = ''; $('time').value = $('sort').value = ''; list(); };
    $('pages').onclick = e => {
      const b = e.target.closest('button[data-p]'); if (!b || b.disabled) return;
      pg = +b.dataset.p; list(true);
      $('all').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });       // glide back to the top of the list
      $('grid').querySelector('a')?.focus({ preventScroll: true });
    };
    $('start').onclick = () => $('all').scrollIntoView();
    list();
  }

  /* ── one article ── */
  const PROGRAMMES = {
    'Careers': ['AI Digital Marketer', 'ai-digital-marketer', [['Duration', '8 weeks'], ['Format', 'Live online classes with real projects'], ['Fee', '₹19,999, EMI available']]],
    'AI tools': ['AI Digital Marketer', 'ai-digital-marketer', [['Duration', '8 weeks'], ['Format', 'Live online classes with real projects'], ['Fee', '₹19,999, EMI available']]],
    'Performance marketing': ['AI Performance Marketing Residency', 'digital-marketing-ai', [['Duration', '4 months'], ['Format', '100% live online'], ['Fee', 'On enquiry']]],
    'Entrepreneurship': ['Entrepreneurship & AI Accelerator', 'entrepreneurship-ai', [['Duration', '15 weeks'], ['Format', '1-on-1 mentorship'], ['Fee', '₹62,000']]]
  };
  function article(p){
    const used = new Set([p]);
    const take = n => {                                     // same topic first, then the rest; never twice on one page
      const out = [...POSTS.filter(q => q.cat === p.cat), ...POSTS.filter(q => q.cat !== p.cat)].filter(q => !used.has(q)).slice(0, n);
      out.forEach(q => used.add(q)); return out;
    };
    const strip = take(4); strip.splice(1, 0, p);
    const four = take(4), five = take(5), more = take(4);
    const pure = five.every(q => q.cat === p.cat), [prog, url, facts] = PROGRAMMES[p.cat];
    view.innerHTML = `
    <div class="paper"><div class="wrap">
      <div class="dateline"><span>${p.date}</span><a href="#library">← All articles</a></div>
      <a class="mast" href="#library"><small>The</small>Journal</a>
    </div>
    <div class="wrap"><nav class="cats" aria-label="Topics">${CATS.map(c => `<a href="#${key(c)}" ${c === p.cat ? 'aria-current="true"' : ''}>${c}</a>`).join('')}</nav>
      <div class="strip">${strip.map(q => `<a href="#${q.slug}" ${q === p ? 'aria-current="page"' : ''}><h4>${esc(q.title)}</h4><span class="meta">${q.min} min read</span></a>`).join('')}</div>
    </div></div>
    <div class="feature"><div class="wrap pic">${art(p, 'big')}</div>
      <div class="card"><h1>${esc(p.title)}</h1><p>${esc(p.sum)}</p>${meta(p)}
        <a class="pill" href="#read/${p.slug}">Continue reading →</a></div>
    </div>
    <div class="paper"><div class="wrap four">${four.map(q => card(q)).join('')}</div></div>
    <section class="topics"><div class="wrap"><h2 style="font-size:34px">Browse by topic</h2>
      <div class="cols">${CATS.map(c => `<div class="col"><h3>${c}</h3>${POSTS.filter(q => q.cat === c && q !== p).slice(0, 3).map(q => `<a href="#${q.slug}">${esc(q.title)}<span class="meta">${q.min} min read</span></a>`).join('')}</div>`).join('')}</div>
    </div></section>
    <section class="sec paper"><div class="wrap"><h2>${pure ? 'More in ' + p.cat.toLowerCase().replace('ai ', 'AI ') : 'More to read'}</h2>
      <div class="spot"><div class="side">${five.slice(1, 3).map(q => card(q)).join('')}</div>${card(five[0], 'big')}<div class="side">${five.slice(3).map(q => card(q)).join('')}</div></div>
    </div></section>
    <section class="sec learn"><div class="wrap"><h2>Keep learning</h2>
      <div class="split">
        <div class="promo"><span class="hand">A programme to go with this</span><h3>${prog}</h3>
          <dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
          <a class="pill" href="https://skillsyncinfinity.com/course/${url}" target="_blank" rel="noopener">Open course page ↗</a></div>
        <div class="quad">${more.map(q => card(q)).join('')}</div>
      </div>
    </div></section>`;
  }

  /* ── reading page: the same template for every article; only the data changes ── */
  const SAMPLE = `
## Section heading
Your paragraph text goes here. This placeholder shows how a normal paragraph will look once the real article is added.

A second paragraph follows, so you can judge the spacing and line length.

## A list of points
- First point
- Second point
- Third point

> A line you want readers to remember goes here.

## A comparison table
| Option | Detail | Detail |
| Option A | Text | Text |
| Option B | Text | Text |

## Common questions
? A question readers often ask
The answer goes here.`;
  const inline = t => esc(t)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  // plain text → blocks: ## heading, ### sub-heading, - list, 1. list, > quote, | table |, ? question
  function blocks(text){
    const lines = text.split('\n').map(l => l.trim()), out = [], heads = [];
    const run = (i, re) => { const got = []; while (i < lines.length && re.test(lines[i])) got.push(lines[i++]); return [got, i]; };
    for (let i = 0; i < lines.length;) {
      const l = lines[i];
      let got;
      if (!l) i++;
      else if (l.startsWith('## ')) { heads.push(l.slice(3)); out.push(`<h2 id="s${heads.length}">${inline(l.slice(3))}</h2>`); i++; }
      else if (l.startsWith('### ')) { out.push(`<h3>${inline(l.slice(4))}</h3>`); i++; }
      else if (/^- /.test(l)) { [got, i] = run(i, /^- /); out.push(`<ul>${got.map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`); }
      else if (/^\d+\. /.test(l)) { [got, i] = run(i, /^\d+\. /); out.push(`<ol>${got.map(x => `<li>${inline(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`); }
      else if (l.startsWith('> ')) { [got, i] = run(i, /^> /); out.push(`<blockquote>${inline(got.map(x => x.slice(2)).join(' '))}</blockquote>`); }
      else if (l.startsWith('|')) {
        [got, i] = run(i, /^\|/);
        const rows = got.filter(r => !/^[|\s:-]+$/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())));
        const tr = (r, tag) => `<tr>${r.map(c => `<${tag}>${c}</${tag}>`).join('')}</tr>`;
        if (rows.length) out.push(`<div class="table"><table><thead>${tr(rows[0], 'th')}</thead><tbody>${rows.slice(1).map(r => tr(r, 'td')).join('')}</tbody></table></div>`);
      }
      else if (l.startsWith('? ')) { [got, i] = run(i + 1, /^(?!#{2,3} |\? ).+/); out.push(`<details><summary>${inline(l.slice(2))}</summary><p>${inline(got.join(' '))}</p></details>`); }
      else { [got, i] = run(i, /^(?!## |### |- |\d+\. |> |\||\? ).+/); out.push(`<p>${inline(got.join(' '))}</p>`); }
    }
    return { out, heads };
  }
  const LAYOUTS = ['classic', 'split', 'banner', 'cover'];
  function reading(p){
    const layout = LAYOUTS[(p.id - 1) % 4], written = ARTICLES[p.slug]?.trim();
    const { out, heads } = blocks(written || SAMPLE);
    const [prog, url, facts] = PROGRAMMES[p.cat];
    const offer = `<aside class="offer"><small>Go further</small><h3>${prog}</h3><p>${facts.map(([k, v]) => `${k}: ${v}`).join('<br>')}</p><a class="pill" href="https://skillsyncinfinity.com/course/${url}" target="_blank" rel="noopener">Open course page ↗</a></aside>`;
    const toc = heads.length > 1 ? `<nav class="toc" aria-label="In this article"><b>In this article</b>${heads.map((h, i) => `<button type="button" data-goto="s${i + 1}">${inline(h)}</button>`).join('')}</nav>` : '';
    // the course card moves with the layout: in the side rail, midway through the text, or at the end
    if (layout === 'banner') { const h = out.map((b, i) => b.startsWith('<h2') ? i : -1).filter(i => i >= 0); out.splice(h[2] ?? out.length, 0, offer); }
    else if (layout !== 'split') out.push(offer);
    const text = `<article class="prose">${written ? '' : '<p class="notice">Layout preview: the text below is a placeholder. The full article hasn’t been added yet.</p>'}${layout === 'banner' ? toc : ''}${out.join('')}</article>`;
    const rail = layout === 'banner' ? '' : `<div class="rail">${toc}${layout === 'split' ? offer : ''}</div>`;
    const words = `<span class="tag">${p.cat}</span><h1>${esc(p.title)}</h1><p class="stand">${esc(p.sum)}</p><span class="meta">${p.date} · ${p.min} min read</span>`;
    const cover = `<div class="rcover">${art(p, 'big')}</div>`;
    const head = {
      classic: `<header class="wrap rhead">${words}</header><div class="wrap">${cover}</div>`,
      split: `<header class="wrap rhead"><div>${words}</div>${cover}</header>`,
      banner: `<header class="rhead band ${['', 'lilac', 'paper-tone'][p.id % 3]}"><div class="wrap">${words}</div></header><div class="wrap">${cover}</div>`,
      cover: `<div class="wrap">${cover}</div><header class="wrap rhead">${words}</header>`
    }[layout];
    const at = POSTS.indexOf(p), prev = POSTS[at - 1], next = POSTS[at + 1];
    const related = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 3);
    view.innerHTML = `
    <div class="v-${layout}">
      <div class="wrap crumbs"><a href="#${p.slug}">← Back</a><a href="#library">All articles</a></div>
      ${head}
      <div class="wrap rbody">${layout === 'split' ? text + rail : rail + text}</div>
      <section class="after"><div class="wrap"><h2>Read next</h2>
        <div class="three">${related.map(q => card(q).replace(`href="#${q.slug}"`, `href="#read/${q.slug}"`)).join('')}</div>
        <div class="pager">${prev ? `<a class="pill" href="#read/${prev.slug}">← Newer article</a>` : '<span></span>'}${next ? `<a class="pill" href="#read/${next.slug}">Older article →</a>` : ''}</div>
      </div></section>
    </div>`;
    view.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => document.getElementById(b.dataset.goto).scrollIntoView());
  }

  /* ── routing: #slug opens an article, #read/slug its full page, #careers etc. filters the library ── */
  function route(smooth){
    const h = location.hash.slice(1);
    const post = POSTS.find(p => p.slug === h), cat = CATS.find(c => key(c) === h);
    const full = h.startsWith('read/') && POSTS.find(p => p.slug === h.slice(5));
    if (full) { reading(full); document.title = full.title + ' | SkillSync Journal'; }
    else if (post) { article(post); document.title = post.title + ' | SkillSync Journal'; }
    else {
      filter = cat || ''; query = ''; library(); document.title = 'SkillSync Infinity Journal';
      if (cat) {
        scrollTo({ top: 0, behavior: 'instant' });
        if (smooth && !calm.matches) requestAnimationFrame(() => document.querySelector('#all').scrollIntoView({ behavior: 'smooth' }));
        else document.querySelector('#all').scrollIntoView({ behavior: 'instant' });
        return;
      }
    }
    scrollTo({ top: 0, behavior: 'instant' });
  }
  document.querySelector('#barnav').innerHTML = CATS.map(c => `<a href="#${key(c)}">${c}</a>`).join('');
  addEventListener('hashchange', () => swap(() => route(true)));

  /* ── opened from the home page it sits in a sliding layer; opened on its own it links back ── */
  const framed = window.parent !== window;
  const leave = () => framed ? parent.postMessage({ type: 'blog:close' }, '*') : location.assign('/');
  document.querySelector('#home').onclick = leave;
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
    if (e.source !== parent || e.data?.type !== 'blog:open') return;
    const to = e.data.hash;                                // an article asked for by name, from another page
    if (to) { if (location.hash === '#' + to) route(); else location.replace('#' + to); }
    else if (location.hash && location.hash !== '#library') location.replace('#library'); else route();
    document.querySelector('#home').focus({ preventScroll: true });
  });
  route();
  (window.requestIdleCallback || setTimeout)(() => warm(POSTS));
  });
}

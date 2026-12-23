// @ts-nocheck
/* Courses page behaviour, ported 1:1 from the original courses.html script:
   hash router (library, course detail), flagship folders, weekend sprints, filters and search,
   pagination, enquiry links, layer hand-shake with the home page. */
import { COURSES, COURSE_LINKS, COURSES_SOON, batchNote } from "@/data/courses";
import { TOOL_ICONS } from "@/data/tool-icons";
import { trackGlobalListeners } from "@/lib/dispose";
import { openBrochure } from "./brochure";

export function initCourses(): () => void {
  return trackGlobalListeners(() => {

  // all course content lives in courses-data.js; this file only draws it
  const C = COURSES, L = COURSE_LINKS, SOON = COURSES_SOON;
  const view = document.querySelector('#view');
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const wa = text => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(text)}`;
  const ask = c => wa(`Hi SkillSync, I'm interested in the ${c.title}`);
  const callUrl = L.call;

  const ICON = {
    'ai-data': '<path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/>',
    'programming-cloud': '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    'engineering': '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    'business-finance': '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
    'design': '<path d="M12 21l8-8-4-4-8 8v4zM14 7l3-3 4 4-3 3"/>',
    'cyber-security': '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    'healthcare-psychology': '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.4 12 20 12 20z"/>'
  };
  const CATS = [
    { n: 'AI & data', k: 'ai-data', s: 'AI & data' },
    { n: 'Programming & cloud', k: 'programming-cloud', s: 'Programming & cloud' },
    { n: 'Electronics & engineering', k: 'engineering', s: 'Electronics' },
    { n: 'Business, management & finance', k: 'business-finance', s: 'Business & finance' },
    { n: 'Design & creative', k: 'design', s: 'Design' },
    { n: 'Cyber security', k: 'cyber-security', s: 'Cyber security' },
    { n: 'Healthcare & psychology', k: 'healthcare-psychology', s: 'Healthcare' }
  ];
  const FLAG = 'Flagship programmes';
  const short = c => (CATS.find(x => x.n === c) || { s: 'Programme' }).s;
  const TYPES = { program: 'Flagship programmes', long: '3-month courses', sprint: 'Weekend sprints' };
  const count = f => C.filter(f).length;

  /* ── cover art, drawn per course until photos are added ── */
  const TONES = [
    ['#f4f2ec', '#5b34e6', '#c9e83c', '#e8e5dc'],
    ['#f1f9c4', '#17161b', '#5b34e6', '#e6f49b'],
    ['#17161b', '#f4f2ec', '#dff562', '#2a2930'],
    ['#f0ecff', '#7c5cf0', '#17161b', '#e2dbff']
  ];
  const MOTIF = {
    'AI & data': (a, b, v) => {
      let s = ''; const L1 = [[90, 80], [90, 130], [90, 180]], L2 = [[200, 60], [200, 105], [200, 150], [200, 200]], L3 = [[310, 105], [310, 160]];
      for (const p of L1) for (const q of L2) s += `<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="${a}" stroke-width="2" opacity=".28"/>`;
      for (const p of L2) for (const q of L3) s += `<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="${a}" stroke-width="2" opacity=".28"/>`;
      [...L1, ...L2].forEach(([x, y], i) => s += `<circle cx="${x}" cy="${y}" r="${i % 3 === v % 3 ? 13 : 9}" fill="${i % 3 === v % 3 ? b : a}"/>`);
      L3.forEach(([x, y], i) => s += `<circle cx="${x}" cy="${y}" r="${i === v % 2 ? 18 : 12}" fill="${i === v % 2 ? b : a}"/>`);
      return s;
    },
    'Programming & cloud': (a, b, v) => {
      let s = `<rect x="64" y="46" width="272" height="168" rx="18" fill="${a}" opacity=".16"/><rect x="64" y="46" width="272" height="34" rx="18" fill="${a}" opacity=".3"/>`;
      [0, 1, 2].forEach(i => s += `<circle cx="${88 + i * 18}" cy="63" r="5" fill="${i === v % 3 ? b : a}"/>`);
      [[96, 90, 70], [120, 114, 110], [120, 138, 60], [96, 162, 90], [120, 186, 80]].forEach(([x, y, w], i) => s += `<rect x="${x}" y="${y}" width="${w}" height="9" rx="4.5" fill="${i === v % 5 ? b : a}" opacity="${i === v % 5 ? 1 : .55}"/>`);
      s += `<path d="M262 116l-24 22 24 22M296 116l24 22-24 22" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
      return s;
    },
    'Electronics & engineering': (a, b, v) => {
      let s = `<rect x="150" y="80" width="100" height="100" rx="14" fill="${a}"/><rect x="172" y="102" width="56" height="56" rx="8" fill="${b}"/>`;
      for (let i = 0; i < 4; i++) { const o = 166 + i * 22; s += `<path d="M${o} 80V44H${i < 2 ? 80 : 320}M${o} 180v36H${i < 2 ? 80 : 320}" fill="none" stroke="${a}" stroke-width="4" opacity=".5"/><circle cx="${i < 2 ? 80 : 320}" cy="44" r="7" fill="${a}"/><circle cx="${i < 2 ? 80 : 320}" cy="216" r="7" fill="${i === v % 4 ? b : a}"/>`; }
      return s;
    },
    'Business, management & finance': (a, b, v) => {
      let s = '';
      for (let i = 0; i < 5; i++) s += `<rect x="${52 + i * 66}" y="${200 - (50 + i * 22 + (v * 6))}" width="48" height="${50 + i * 22 + v * 6}" rx="10" fill="${i === 4 ? b : a}" opacity="${i === 4 ? 1 : .3 + i * .14}"/>`;
      s += `<path d="M44 168L130 128L210 140L350 52" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 14"/><circle cx="350" cy="52" r="20" fill="${b}"/>`;
      return s;
    },
    'Design & creative': (a, b, v) => {
      let s = `<circle cx="150" cy="130" r="64" fill="${a}" opacity=".75"/><circle cx="214" cy="130" r="64" fill="${b}" opacity=".85"/><circle cx="182" cy="${78 - v * 4}" r="44" fill="${a}" opacity=".35"/>`;
      s += `<path d="M60 206C130 160 250 230 350 150" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><rect x="334" y="136" width="24" height="24" rx="4" fill="${a}"/>`;
      return s;
    },
    'Cyber security': (a, b, v) => {
      let s = `<path d="M200 36l86 32v62c0 52-36 84-86 98-50-14-86-46-86-98V68z" fill="${a}" opacity=".9"/><path d="M200 56l66 24v50c0 40-27 66-66 78-39-12-66-38-66-78V80z" fill="${b}" opacity=".35"/>`;
      s += `<rect x="176" y="120" width="48" height="40" rx="8" fill="${b}"/><path d="M185 120v-12a15 15 0 0130 0v12" fill="none" stroke="${b}" stroke-width="8"/>`;
      for (let i = 0; i < 3; i++) s += `<circle cx="${50 + i * 26}" cy="${210 - ((v + i) % 3) * 8}" r="5" fill="${a}" opacity=".6"/><circle cx="${350 - i * 26}" cy="${50 + ((v + i) % 3) * 8}" r="5" fill="${a}" opacity=".6"/>`;
      return s;
    },
    'Healthcare & psychology': (a, b, v) => {
      let s = `<path d="M20 150H110L134 96L168 196L200 120L224 150H380" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<rect x="168" y="30" width="64" height="64" rx="16" fill="${b}"/><path d="M200 46v32M184 62h32" stroke="${a === '#17161b' ? '#17161b' : '#fff'}" stroke-width="9" stroke-linecap="round"/>`;
      s += `<circle cx="${70 + v * 20}" cy="210" r="16" fill="${a}" opacity=".35"/><circle cx="${300 - v * 20}" cy="205" r="22" fill="${a}" opacity=".2"/>`;
      return s;
    },
    [FLAG]: (a, b, v) => `<path d="M200 130C170 76 90 68 90 130s80 54 110 0 110-62 110 0-80 54-110 0" fill="none" stroke="${a}" stroke-width="22" stroke-linecap="round" opacity=".85"/><circle cx="${110 + v * 90}" cy="${v === 1 ? 168 : 92}" r="20" fill="${b}"/><rect x="40" y="206" width="${120 + v * 40}" height="10" rx="5" fill="${b}" opacity=".6"/>`
  };
  function motifArt(c) {
    const n = c.i + 1, v = n % 3, [bg, a, b, d] = TONES[(n + (n >> 2)) % 4];
    const motif = MOTIF[c.cat] || MOTIF[FLAG];
    return `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="260" fill="${bg}"/><circle cx="${(n * 83) % 400}" cy="${(n * 29) % 120}" r="${70 + n % 5 * 12}" fill="${d}" opacity=".55"/>${motif(a, b, v)}</svg>`;
  }
  /* ── course image: freeCodeCamp-style logo tile (dark navy, the technology's own logos, centred) ── */
  const SUBJECT = {
    'digital-marketing-ai': ['Meta Ads Manager', 'Google Ads', 'ChatGPT'], 'ai-digital-marketer': ['ChatGPT', 'Google Ads', 'GA4'],
    'entrepreneurship-ai': ['Claude', 'Zapier', 'Perplexity'], 'data-science': ['Python', 'pandas', 'Power BI'],
    'embedded-systems': ['Arduino', 'Embedded C', 'ATmega328'], 'artificial-intelligence': ['Python', 'scikit-learn', 'ChatGPT'],
    'generative-agentic-ai': ['ChatGPT', 'LangChain', 'Claude'], 'data-analysis': ['Excel', 'SQL', 'Power BI'],
    'business-analysis': ['Jira', 'Power BI', 'Excel'], 'machine-learning': ['Python', 'scikit-learn', 'NumPy'],
    'python-programming': ['Python'], 'java-programming': ['Java JDK'], 'dsa-with-python': ['Python', 'LeetCode'],
    'front-end-web-development': ['HTML', 'CSS', 'JavaScript'], 'full-stack-web-development': ['React', 'Node.js', 'MongoDB'],
    'android-app-development': ['Android Studio', 'Kotlin'], 'cloud-computing': ['AWS', 'Microsoft Azure', 'Google Cloud'],
    'aws': ['AWS'], 'devops': ['Docker', 'Kubernetes', 'Jenkins'], 'internet-of-things': ['Arduino', 'ESP32', 'Raspberry Pi'],
    'vlsi': ['Verilog', 'Xilinx Vivado'], 'robotics': ['Arduino', 'Python', 'ROS (intro)'], 'hybrid-electric-vehicle': ['MATLAB', 'Simulink'],
    'nanotechnology': ['Research papers', 'Simulation tools'], 'digital-marketing': ['Google Ads', 'Meta Ads Manager', 'GA4'],
    'human-resource-management': ['Excel', 'LinkedIn Recruiter', 'HRMS tools'], 'finance': ['Excel', 'Google Sheets', 'Tally'],
    'stock-market': ['TradingView', 'Screener'], 'startup-entrepreneurship': ['ChatGPT', 'Lean Canvas', 'Canva'],
    'operations-supply-chain': ['Excel', 'ERP basics'], 'product-project-management': ['Jira', 'Trello', 'Notion'],
    'ui-ux-design': ['Figma', 'FigJam', 'Miro'], 'graphic-designing': ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    'autocad': ['AutoCAD'], 'car-design': ['Sketchbook', 'Blender (intro)', 'Adobe Photoshop'],
    'cyber-security-ethical-hacking': ['Kali Linux', 'Wireshark', 'Metasploit'], 'medical-coding': ['ICD-10-CM', 'CPT', 'HCPCS'],
    'clinical-trial-research': ['ICH-GCP guidelines', 'CDMS basics', 'Excel'], 'psychology': ['Case studies', 'Psychometric tools']
  };
  const onDark = hex => { const n = parseInt(String(hex).slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (.2126 * r + .7152 * g + .0722 * b) / 255 < .3 ? '#f5f5f7' : hex; };
  function art(c) {
    const TI = TOOL_ICONS;
    const names = (SUBJECT[c.slug] || c.tools).filter(t => TI[t]).slice(0, 3);
    if (!names.length) return motifArt(c);
    const [big, side] = names.length === 1 ? [124, 0] : names.length === 2 ? [96, 96] : [108, 72];
    const xs = names.length === 1 ? [200] : names.length === 2 ? [128, 272] : [200, 84, 316];
    const first = TI[names[0]], glow = first.m ? first.b : first.c;
    const mark = (t, x, size) => {
      const i = TI[t], y = 130 - size / 2, x0 = x - size / 2;
      return i.m
        ? `<g><rect x="${x0}" y="${y}" width="${size}" height="${size}" rx="${size * .22}" fill="${i.b}"/><text x="${x}" y="${130 + size * .15}" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="${size * (i.m.length > 1 ? .36 : .5)}" fill="${i.c}">${esc(i.m)}</text></g>`
        : `<svg x="${x0}" y="${y}" width="${size}" height="${size}" viewBox="${i.v}" fill="${onDark(i.c)}"><path d="${i.d}"/></svg>`;
    };
    // the hero logo is drawn last of the sides so it sits on top; sizes: first = big, the rest = side
    const marks = names.map((t, k) => mark(t, xs[k], k === 0 ? big : side)).join('');
    return `<svg class="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(names.join(', '))} logos"><rect width="400" height="260" fill="#0a0a23"/><circle cx="200" cy="130" r="110" fill="${glow}" opacity=".16"/>${marks}</svg>`;
  }
  C.forEach((c, i) => { c.i = i; c.feeNum ??= Infinity; });

  const hoursBits = h => { const m = /^(\S+)\s+(.*)$/.exec(h); return m ? [m[1], m[2]] : [h, '']; };
  const card = c => `<a class="cc" href="#${c.slug}"><span class="pic">${art(c)}<i>${esc(short(c.cat))}</i></span><h3>${esc(c.title)}</h3><p>${esc(c.tag)}</p>
    <span class="row"><span>${c.mods.length} modules · ${esc(c.hours)}</span><b>${esc(c.feeShort)}</b></span></a>`;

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
  const WA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1121 11.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.6-2-1-.9.8a4 4 0 01-1.9-1.9l.8-.9-1-2z" fill="currentColor" stroke="none"/></svg>';
  const CALL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  const TI = TOOL_ICONS;
  const logo = t => { const i = TI[t]; if (!i) return ''; return i.m ? `<i class="tg-m" style="background:${i.b};color:${i.c}" aria-hidden="true">${esc(i.m)}</i>` : `<svg class="tg-i" viewBox="${i.v}" fill="${i.c}" aria-hidden="true"><path d="${i.d}"/></svg>`; };
  const MARQ = ['Python','ChatGPT','Claude','Excel','Power BI','Figma','Google Ads','GA4','Zapier','React','Node.js','MongoDB','Docker','Kubernetes','AWS','Git','Arduino','Raspberry Pi','Jupyter','pandas','NumPy','scikit-learn','Jira','Notion','Firebase','Kotlin','Linux','Wireshark','Terraform','Gemini','Postman','Android Studio'].filter(t => TI[t]);
  const DL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';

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
    view.innerHTML = `
    <section class="hero">
      <h1>Learn it live.<br><em>Build it for real</em></h1>
      <p class="sub">${C.length} courses taught live online by industry trainers, from 8-week programmes to weekend sprints. Every one ends with a project and a certificate.</p>
      <div class="btns"><button class="pill" type="button" id="browse">Browse courses</button><a class="pill ghost" href="${wa("Hi SkillSync, I'd like help choosing a course")}" target="_blank" rel="noopener">Ask us on WhatsApp</a></div>
      <div class="folds" id="programmes">${progs.map((c, k) => `<div class="fold f${k + 1}"><a class="fold-link" href="#${c.slug}" aria-label="${esc(c.title)}: view course"></a><span class="fold-in"><span class="fold-card"><span class="fold-art">${art(c)}</span>
        <span class="fold-info"><span class="fold-d">${esc(c.proj || (c.facts && c.facts[0]) || c.tag)}</span><span class="fold-btns"><a class="fb pri" href="#${c.slug}">View course</a><a class="fb sec" href="${ask(c)}" target="_blank" rel="noopener">Enquire</a></span></span></span>
        <span class="fold-body"><span class="fold-top"><b class="fold-n">0${k + 1}</b><svg class="fold-arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>
          <span class="fold-txt"><small>${esc(c.badge)} · ${esc(c.hours)}</small><b>${esc(c.title)}</b>${c.slug === 'digital-marketing-ai' ? '<em class="fold-pills"><i>PFP Model Available</i><i>Job Assistance Guaranteed</i></em>' : ''}<span>${esc(c.tag)}</span></span></span></span></div>`).join('')}</div>
      <div class="flagnote" aria-hidden="true"><svg viewBox="0 0 80 84" focusable="false"><path class="tail" d="M60 80C72 54 18 54 30 14"/><path class="head" d="M16 28 30 11 43 27"/></svg><p>These are our flagship programmes</p></div>
      <div class="stripe"><span>Live online</span><span>Industry trainers</span><span>Certificate with a unique ID</span><span>Weekend sprints from ₹2,999</span></div>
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
    ${SOON.length ? `<section class="soon"><div class="wrap"><div class="blockhead"><h2>Coming soon</h2><p>Join the waitlist and we will message you early-bird pricing before the batch opens.</p></div>
      <div class="two">${SOON.map(s => `<div class="sc"><div><span class="badge">Waitlist</span><h3>${esc(s.title)}</h3><p>${esc(s.note)}</p></div><a class="pill purple" href="${wa(`Hi SkillSync, please add me to the waitlist for ${s.title}`)}" target="_blank" rel="noopener">Join the waitlist</a></div>`).join('')}</div></div></section>` : ''}
    <div class="wrap"><section class="cta"><div><h2>Not sure where to <em>start?</em></h2><p>Talk to a founder for 15 minutes. We will look at your goals and tell you honestly which course fits, or whether you need one at all.</p></div>
      <div class="acts"><a class="pill lime wide" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a slot</a><a class="pill outline wide" href="${wa("Hi SkillSync, I'd like help choosing a course")}" target="_blank" rel="noopener">${WA_ICON}Chat on WhatsApp</a></div></section></div>`;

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
      if (item.course) location.hash = item.course.slug;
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

  /* ── one course: the same template for every course; only the data changes ── */
  const FIC = {
    screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'
  };
  const fi = (k, t) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${FIC[k]}</svg><span>${esc(t)}</span></li>`;
  const LAYOUTS = ['aca', 'split', 'band', 'tiles'];
  const LOGO = '<svg viewBox="0 0 32 24" aria-hidden="true"><image href="/brand/logo-symbol.webp" x="0" y="1.2" width="32" height="21.9" /></svg>';

  function detail(c) {
    const [hn, hl] = hoursBits(c.hours), nm = c.mods.length;
    const modWord = 'modules';
    const group = c.mods.some(m => m[2]);
    const facts = [fi('screen', c.fmt), c.level && fi('cap', c.level), fi('award', c.cert), batchNote(c) && fi('cal', batchNote(c)), ...(c.facts || []).map(t => fi('check', t))].filter(Boolean).join('');
    const save = c.feeWas ? `<s>${esc(c.feeWas)}</s><em>${esc(c.save || '')}</em>` : '';
    const buy = `<aside class="buy">
      <div class="buycard"><span class="lab">Course fee</span>
        <div class="fee"><b>${esc(c.fee)}</b>${save}</div><p class="fnote">${esc(c.feeNote)}</p>
        <div class="tl"><div><b>${nm}</b><span>${modWord}</span></div><div><b>${esc(hn)}</b><span>${esc(hl)}</span></div></div>
        <ul class="factl">${facts}</ul>
        <a class="pill wide wa" href="${ask(c)}" target="_blank" rel="noopener">${WA_ICON}Ask on WhatsApp</a>
        <a class="pill purple wide" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a slot</a>
        <button class="pill outline wide" type="button" data-brochure="${esc(c.title)}" data-link="${esc(c.brochure || L.brochure || '')}">${DL_ICON}Download brochure</button>
      </div>
      ${c.proj ? `<div class="sideblk"><h3>Project</h3><p>${esc(c.proj)}</p></div>` : ''}
      ${c.who?.length ? `<div class="sideblk"><h3>Who it’s for</h3><ul>${c.who.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}
      ${c.prereq ? `<div class="sideblk"><h3>Prerequisites</h3><p>${esc(c.prereq)}</p></div>` : ''}
      ${c.tools?.length ? `<div class="sideblk"><h3>Tools you’ll use</h3><div class="tools">${c.tools.map(t => `<span>${logo(t)}${esc(t)}</span>`).join('')}</div></div>` : ''}
    </aside>`;

    const num = i => String(i + 1).padStart(2, '0');
    let curriculum;
    {
      let last = '';
      const rows = c.mods.map((m, i) => {
        const g = group && m[2] !== last ? `<h3 class="grp">${esc(last = m[2])}</h3>` : '';
        const subs = m[1].length;
        const head = `<span class="n">${num(i)}</span><b>${esc(m[0])}</b>${subs ? `<small>${subs} ${subs === 1 ? 'topic' : 'topics'}</small>` : ''}`;
        return g + (subs ? `<details class="mod" ${i === 0 ? 'open' : ''}><summary>${head}</summary><ul>${m[1].map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : `<div class="mod flat"><summary>${head}</summary></div>`);
      }).join('');
      curriculum = `<div class="hrow"><h2>Course contents</h2><button type="button" class="link" id="toggle">Expand all</button></div>${rows}`;
    }
    const main = `<div class="main">
      ${c.placeholder ? '<p class="notice">Layout preview: some details on this page are placeholders.</p>' : ''}
      <section class="blk"><h2>What you’ll learn</h2><ul class="learn2">${c.out.map(o => `<li>${esc(o)}</li>`).join('')}</ul></section>
      <section class="blk" id="curr">${curriculum}</section>
      ${c.roles?.length ? `<section class="blk"><h2>Where it can lead</h2><div class="roles">${c.roles.map(r => `<span>${esc(r)}</span>`).join('')}</div><p class="fine">Roles this course prepares you for. It is not a job guarantee.</p></section>` : ''}
      <section class="blk faq"><h2>Common questions</h2>${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
    </div>`;

    const desc = c.kind === 'sprint' || c.kind === 'long' ? `${c.tag} Taught live online by an industry trainer, with a SkillSync certificate at the end.` : c.tag;
    const cover = `<div class="cover">${art(c)}<div class="tags"><span>Live online</span><span>${esc(short(c.cat))}</span><span>Certificate included</span></div></div>`;
    const by = `<div class="by"><i>${LOGO}</i><span>A course by <b>SkillSync Infinity</b></span></div>`;
    const lead = `${cover}<div class="lead">${by}<h1>${esc(c.title)}</h1><p class="stand">${esc(desc)}</p></div>`;
    const mainFull = main.replace('<div class="main">', '<div class="main">' + lead);

    const related = [...C.slice(c.i + 1), ...C.slice(0, c.i)].sort((a, b) => (b.cat === c.cat) - (a.cat === c.cat) || 0).slice(0, 3);
    const prev = C[c.i - 1], next = C[c.i + 1];
    view.className = 'has-dock';
    view.innerHTML = `
    <div class="v-ref">
      <div class="wrap dcrumbs"><nav aria-label="Breadcrumb"><a href="#library">Courses</a><span>/</span><a href="#${c.cat === FLAG ? 'programmes' : 'topic/' + CATS.find(t => t.n === c.cat).k}">${esc(c.cat === FLAG ? 'Programmes' : short(c.cat))}</a><span>/</span><b>${esc(c.title)}</b></nav><a href="#library">← All courses</a></div>
      <div class="wrap cols2">${mainFull}${buy}</div>
      <section class="afterc"><div class="wrap"><h2>More courses</h2>
        <div class="three">${related.map(card).join('')}</div>
        <div class="pager">${prev ? `<a class="pill outline" href="#${prev.slug}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="pill outline" href="#${next.slug}">${esc(next.title)} →</a>` : ''}</div>
      </div></section>
    </div>
    <div class="dock"><a class="pill wa" href="${ask(c)}" target="_blank" rel="noopener">${WA_ICON}Ask on WhatsApp</a><a class="pill purple" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a call</a></div>`;
    const side = view.querySelector('.buy');   // keeps the price column in view while the left side scrolls; a tall column stops with its bottom edge visible
    const fit = () => { if (side && side.isConnected) side.style.top = Math.min(84, innerHeight - side.offsetHeight - 24) + 'px'; };
    fit(); addEventListener('resize', fit); setTimeout(fit, 600);
    const t = document.getElementById('toggle');
    if (t) t.onclick = () => {
      const all = [...view.querySelectorAll('details.mod')], open = all.some(d => !d.open);
      all.forEach(d => d.open = open); t.textContent = open ? 'Collapse all' : 'Expand all';
    };
  }

  /* ── routing: #slug is a course; #topic/<name>, #programmes, #sprints, #all open the library ── */
  function route(smooth) {
    const h = decodeURIComponent(location.hash.slice(1));
    const c = C.find(x => x.slug === h);
    view.className = '';
    if (c) { detail(c); document.title = c.title + ' | SkillSync Courses'; scrollTo({ top: 0, behavior: 'instant' }); return; }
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
  addEventListener('click', e => {
    const b = e.target.closest?.('[data-brochure]');
    if (b) openBrochure({ title: b.dataset.brochure, link: b.dataset.link || '', whatsapp: L.whatsapp });
  });

  /* ── opened from the home page it sits in a sliding layer; opened on its own it links back ── */
  const framed = window.parent !== window;
  const leave = () => framed ? parent.postMessage({ type: 'courses:close' }, '*') : location.assign('/');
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
    if (e.source !== parent || e.data?.type !== 'courses:open') return;
    const to = e.data.hash ? '#' + e.data.hash : '#library';
    if (location.hash !== to) location.replace(to); else route();
    document.querySelector('#home').focus({ preventScroll: true });
  });
  route();
  });
}

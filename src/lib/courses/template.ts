// @ts-nocheck
/* The HTML of the course cards and of one course's page. Plain strings with no browser code, so the same design is
   drawn in the browser by the /courses engine and on the server by /course/<slug>, /skill-sprints and /pay-after-placement. */
import { COURSES, COURSE_LINKS, batchNote, longDate, upcomingBatch, type Course } from "@/data/courses";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/data/reviews";
import { TOOL_ICONS } from "@/data/tool-icons";

const L = COURSE_LINKS;
/** Every course with its position; a course without a fixed fee sorts last by fee. */
export const C: Course[] = COURSES.map((c, i) => ({ ...c, i, feeNum: c.feeNum ?? Infinity }));
export const courseBySlug = (slug) => C.find((c) => c.slug === slug);

export const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
export const wa = text => `https://wa.me/${L.whatsapp}?text=${encodeURIComponent(text)}`;
export const ask = c => wa(`Hi SkillSync Infinity, I'm interested in the ${c.title}`);
export const callUrl = L.call;

export const CATS = [
  { n: 'AI & data', k: 'ai-data', s: 'AI & data' },
  { n: 'Programming & cloud', k: 'programming-cloud', s: 'Programming & cloud' },
  { n: 'Electronics & engineering', k: 'engineering', s: 'Electronics' },
  { n: 'Business, management & finance', k: 'business-finance', s: 'Business & finance' },
  { n: 'Design & creative', k: 'design', s: 'Design' },
  { n: 'Cyber security', k: 'cyber-security', s: 'Cyber security' },
  { n: 'Healthcare & psychology', k: 'healthcare-psychology', s: 'Healthcare' }
];
export const FLAG = 'Flagship programmes';
export const short = c => (CATS.find(x => x.n === c) || { s: 'Programme' }).s;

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
export function art(c) {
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

const hoursBits = h => { const m = /^(\S+)\s+(.*)$/.exec(h); return m ? [m[1], m[2]] : [h, '']; };
export const card = c => `<a class="cc" href="/course/${c.slug}" data-hash="${c.slug}"><span class="pic">${art(c)}<i>${esc(short(c.cat))}</i></span><h3>${esc(c.title)}</h3><p>${esc(c.tag)}</p>
  <span class="row"><span>${c.mods.length} modules · ${esc(c.hours)}</span><b>${esc(c.feeShort)}</b></span></a>`;

export const WA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 20.5l1.7-5A8.5 8.5 0 1121 11.5z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.6-2-1-.9.8a4 4 0 01-1.9-1.9l.8-.9-1-2z" fill="currentColor" stroke="none"/></svg>';
export const CALL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
export const TI = TOOL_ICONS;
export const logo = t => { const i = TI[t]; if (!i) return ''; return i.m ? `<i class="tg-m" style="background:${i.b};color:${i.c}" aria-hidden="true">${esc(i.m)}</i>` : `<svg class="tg-i" viewBox="${i.v}" fill="${i.c}" aria-hidden="true"><path d="${i.d}"/></svg>`; };

const DL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';

/* ── one course: the same template for every course; only the data changes ── */
const FIC = {
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'
};
const fi = (k, t) => `<li><svg viewBox="0 0 24 24" aria-hidden="true">${FIC[k]}</svg><span>${esc(t)}</span></li>`;
const LOGO = '<svg viewBox="0 0 32 24" aria-hidden="true"><image href="/brand/logo-symbol.webp" x="0" y="1.2" width="32" height="21.9" /></svg>';

/** The fee card with the course facts beside it. */
export function buyHtml(c) {
  const [hn, hl] = hoursBits(c.hours), nm = c.mods.length;
  const modWord = 'modules';
  const full = c.page;
  const facts = [!full && fi('screen', c.fmt), !full && c.level && fi('cap', c.level), !full && fi('award', c.cert), batchNote(c) && fi('cal', batchNote(c)), ...((full ? full.side : c.facts) || []).map(t => fi('check', t))].filter(Boolean).join('');
  const save = c.feeWas ? `<s>${esc(c.feeWas)}</s><em>${esc(c.save || '')}</em>` : '';
  return `<aside class="buy">
    <div class="buycard"><span class="lab">Course fee</span>
      <div class="fee"><b>${esc(c.fee)}</b>${save}</div><p class="fnote">${esc(c.feeNote)}</p>${c.feeLink ? `<p class="fnote words"><a href="${c.feeLink[1]}">${esc(c.feeLink[0])}</a></p>` : ''}
      <div class="tl"><div><b>${nm}</b><span>${modWord}</span></div><div><b>${esc(hn)}</b><span>${esc(hl)}</span></div></div>
      <ul class="factl">${facts}</ul>
      <a class="pill wide wa" href="${ask(c)}" target="_blank" rel="noopener">${WA_ICON}Ask on WhatsApp</a>
      <a class="pill purple wide" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a slot</a>
      <button class="pill outline wide" type="button" data-brochure="${esc(c.title)}" data-link="${esc(c.brochure || L.brochure || '')}">${DL_ICON}Download brochure</button>
    </div>
    ${c.proj ? `<div class="sideblk"><h3>Project</h3><p>${esc(c.proj)}</p></div>` : ''}
    ${!full && c.who?.length ? `<div class="sideblk"><h3>Who it’s for</h3><ul>${c.who.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : ''}
    ${!full && c.prereq ? `<div class="sideblk"><h3>Prerequisites</h3><p>${esc(c.prereq)}</p></div>` : ''}
    ${c.tools?.length ? `<div class="sideblk"><h3>Tools you’ll use</h3><div class="tools">${c.tools.map(t => `<span>${logo(t)}${esc(t)}</span>`).join('')}</div></div>` : ''}
  </aside>`;
}

/** The buttons fixed to the bottom of the screen on phones. */
export const dockHtml = c => `<div class="dock"><a class="pill wa" href="${ask(c)}" target="_blank" rel="noopener">${WA_ICON}Ask on WhatsApp</a><a class="pill purple" href="${callUrl}" target="_blank" rel="noopener">${CALL_ICON}Book a call</a></div>`;
export const byHtml = `<div class="by"><i>${LOGO}</i><span>A course by <b>SkillSync Infinity</b></span></div>`;

/** The sections of a course that has a fuller page (FullPage in courses.ts). */
function fullParts(c, mods) {
  const text = p => esc(p).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>');
  const b = upcomingBatch(c);
  const rows = c.page.glance.map(([k, v]) => [k, k === 'Next batch' ? b && longDate(b.start) : v]).filter(r => r[1]);
  const glance = `<section class="blk"><h2>At a glance</h2><table class="glance"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></section>`;
  return glance + c.page.parts.map(s =>
    s.list === 'mods' ? `<section class="blk" id="curr">${mods(s.h)}</section>`
    : s.list === 'out' ? `<section class="blk"><h2>${esc(s.h)}</h2>${learnHtml(c)}</section>`
    : `<section class="blk words"><h2>${esc(s.h)}</h2>${s.p.map(p => `<p>${text(p)}</p>`).join('')}</section>`).join('\n    ');
}
const learnHtml = c => `<ul class="learn2">${c.out.map(o => `<li>${esc(o)}</li>`).join('')}</ul>`;

/** The Google reviews that data/reviews.ts gives to this page, or nothing if it gives none. */
export function reviewsHtml(page, heading) {
  const list = REVIEWS.filter(r => r.page === page);
  if (!list.length) return '';
  return `<h2>${esc(heading)}</h2>
    <div class="revs">${list.map(r => `<figure class="rev"><span class="stars" role="img" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}</span><blockquote>${esc(r.text)}</blockquote><figcaption><b>${esc(r.name)}</b><small>${esc(r.source)}</small></figcaption></figure>`).join('')}</div>
    <a class="revlink" href="${GOOGLE_REVIEWS_URL}" target="_blank" rel="noopener">Read our reviews on Google</a>`;
}

/** The whole detail view of one course, as HTML. Drawn by /courses#slug in the browser and by /course/<slug> on the server. */
export function detailHtml(c) {
  const reviews = reviewsHtml(`/course/${c.slug}`, 'What a learner says');
  const group = c.mods.some(m => m[2]);

  const num = i => String(i + 1).padStart(2, '0');
  let curriculum;
  {
    let last = '';
    const rows = c.mods.map((m, i) => {
      const g = group && m[2] !== last ? `<h3 class="grp">${esc(last = m[2])}</h3>` : '';
      const subs = m[1].length;
      const head = `<span class="n">${num(i)}</span>${m[3] ? `<span class="mod-text"><b>${esc(m[0])}</b> <span>${esc(m[3])}</span></span>` : `<b>${esc(m[0])}</b>`}${subs ? `<small>${subs} ${subs === 1 ? 'topic' : 'topics'}</small>` : ''}`;
      return g + (subs ? `<details class="mod" ${i === 0 ? 'open' : ''}><summary>${head}</summary><ul>${m[1].map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>` : `<div class="mod flat"><summary>${head}</summary></div>`);
    }).join('');
    curriculum = h => `<div class="hrow"><h2>${esc(h)}</h2>${c.mods.some(m => m[1].length) ? '<button type="button" class="link" id="toggle">Expand all</button>' : ''}</div>${rows}`;
  }
  const main = `<div class="main">
    ${c.placeholder ? '<p class="notice">Layout preview: some details on this page are placeholders.</p>' : ''}
    ${c.page ? fullParts(c, curriculum) : `<section class="blk"><h2>What you’ll learn</h2>${learnHtml(c)}</section>
    <section class="blk" id="curr">${curriculum('Course contents')}</section>`}
    ${c.roles?.length ? `<section class="blk"><h2>Where it can lead</h2><div class="roles">${c.roles.map(r => `<span>${esc(r)}</span>`).join('')}</div><p class="fine">Roles this course prepares you for. It is not a job guarantee.</p></section>` : ''}
    ${reviews ? `<section class="blk">${reviews}</section>` : ''}
    <section class="blk faq"><h2>Common questions</h2>${c.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>
  </div>`;

  const desc = c.lead ? c.lead.intro : c.page ? c.page.intro : c.kind === 'sprint' || c.kind === 'long' ? `${c.tag} Taught live online by an industry trainer, with a SkillSync Infinity certificate at the end.` : c.tag;
  const cover = `<div class="cover">${art(c)}<div class="tags"><span>Live online</span><span>${esc(short(c.cat))}</span><span>Certificate included</span></div></div>`;
  const lead = `${cover}<div class="lead">${byHtml}<h1>${esc(c.lead ? c.lead.h1 : c.title)}</h1>${c.lead ? `<p class="under">${esc(c.lead.under)}</p>` : ''}<p class="stand">${esc(desc)}</p>${c.seeAlso ? `<p class="fine">${esc(c.seeAlso[0])} <a href="${c.seeAlso[1]}" style="text-decoration:underline">${esc(c.seeAlso[2])}</a>.</p>` : ''}</div>`;
  const mainFull = main.replace('<div class="main">', '<div class="main">' + lead);

  const related = [...C.slice(c.i + 1), ...C.slice(0, c.i)].sort((a, b) => (b.cat === c.cat) - (a.cat === c.cat) || 0).slice(0, 3);
  const prev = C[c.i - 1], next = C[c.i + 1];
  return `
  <div class="v-ref">
    <div class="wrap dcrumbs"><nav aria-label="Breadcrumb"><a href="/courses#library">Courses</a><span>/</span><a href="/courses#${c.cat === FLAG ? 'programmes' : 'topic/' + CATS.find(t => t.n === c.cat).k}">${esc(c.cat === FLAG ? 'Programmes' : short(c.cat))}</a><span>/</span><b>${esc(c.title)}</b></nav><a href="/courses#library">← All courses</a></div>
    <div class="wrap cols2">${mainFull}${buyHtml(c)}</div>
    <section class="afterc"><div class="wrap"><h2>More courses</h2>
      <div class="three">${related.map(card).join('')}</div>
      <div class="pager">${prev ? `<a class="pill outline" href="/course/${prev.slug}" data-hash="${prev.slug}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="pill outline" href="/course/${next.slug}" data-hash="${next.slug}">${esc(next.title)} →</a>` : ''}</div>
    </div></section>
  </div>
  ${dockHtml(c)}`;
}

// @ts-nocheck
/* The HTML of the journal's cards and of a full article. Plain strings with no browser code, so the same design is
   drawn in the browser by the /blog engine and on the server by /blog/<slug>. */
import { CATS, PHOTOS, POSTS as POST_DATA } from "@/data/journal";

/** Every post with an id and its position within its category (both choose the drawn art and the page layout).
    Ids count from the oldest post, so a new article at the top of the list does not change the layout of the others. */
const seen = {};
export const POSTS = POST_DATA.map((p, i) => ({ ...p, id: i + 155 - POST_DATA.length, nth: seen[p.cat] = (seen[p.cat] ?? -1) + 1 }));

export const key = c => c.toLowerCase().replace(/\s+/g, '-');
export const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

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
export function art(p, mode){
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

export const meta = p => `<span class="meta">${p.cat} · ${p.date} · ${p.min} min read</span>`;
/** `full` cards open the article itself inside the home page layer; the others open its cover page there. */
export const card = (p, cls = '', full = false) => `<a class="post ${cls}" href="/blog/${p.slug}" data-hash="${full ? 'read/' : ''}${p.slug}"><span class="pic">${art(p, cls === 'big' ? 'big' : '')}</span>${meta(p)}<h3>${esc(p.title)}</h3><p>${esc(p.sum)}</p></a>`;

export const PROGRAMMES = {
  'Careers': ['AI Digital Marketer', 'ai-digital-marketer', [['Duration', '8 weeks'], ['Format', 'Live online classes with real projects'], ['Fee', '₹19,999, EMI available']]],
  'AI tools': ['AI Digital Marketer', 'ai-digital-marketer', [['Duration', '8 weeks'], ['Format', 'Live online classes with real projects'], ['Fee', '₹19,999, EMI available']]],
  'Performance marketing': ['AI Performance Marketing Residency', 'digital-marketing-ai', [['Duration', '4 months'], ['Format', '100% live online'], ['Fee', 'On enquiry']]],
  'Entrepreneurship': ['Entrepreneurship & AI Accelerator', 'entrepreneurship-ai', [['Duration', '15 weeks'], ['Format', '1-on-1 mentorship'], ['Fee', '₹62,000']]]
};

/* the enquiry box an article can place in its text: [enquire: name] */
const ENQUIRE = {
  'pay after placement': ['Ask us about pay after placement', 'It applies to our AI Performance Marketing Residency only, if you meet the programme conditions.', "Hi SkillSync Infinity, I'd like to know about pay after placement"]
};
const enquiry = ([title, text, message]) => `<aside class="offer"><small>Questions?</small><h3>${title}</h3><p>${text}</p><a class="pill" href="https://wa.me/919867394303?text=${encodeURIComponent(message)}" target="_blank" rel="noopener">Ask us on WhatsApp</a> <a class="pill" href="/contact" target="_top">Contact us</a></aside>`;

/* ── reading page: the same template for every article; only the data changes ── */
const inline = t => esc(t)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2" target="_top">$1</a>');   // a page of this site: leaves the home page layer
// plain text → blocks: ## heading, ### sub-heading, - list, 1. list, > quote, | table |, ? question
function blocks(text){
  const lines = text.split('\n').map(l => l.trim()), out = [], heads = [];
  const run = (i, re) => { const got = []; while (i < lines.length && re.test(lines[i])) got.push(lines[i++]); return [got, i]; };
  for (let i = 0; i < lines.length;) {
    const l = lines[i];
    let got;
    if (!l) i++;
    else if (/^\[enquire: .+\]$/.test(l)) { out.push(enquiry(ENQUIRE[l.slice(10, -1)])); i++; }
    else if (l.startsWith('## ')) { heads.push(l.slice(3)); out.push(`<h2 id="s${heads.length}">${inline(l.slice(3))}</h2>`); i++; }
    else if (l.startsWith('### ')) { out.push(`<h3>${inline(l.slice(4))}</h3>`); i++; }
    else if (/^- /.test(l)) { [got, i] = run(i, /^- /); out.push(`<ul>${got.map(x => `<li>${inline(x.slice(2))}</li>`).join('')}</ul>`); }
    else if (/^\d+\. /.test(l)) { [got, i] = run(i, /^\d+\. /); const n = parseInt(got[0]); out.push(`<ol${n > 1 ? ` start="${n}"` : ''}>${got.map(x => `<li>${inline(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`); }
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
/** The whole article page as HTML. Drawn by /blog#read/<slug> in the browser and by /blog/<slug> on the server.
    `text` is the article in the markup described in data/articles.ts; `updated` is shown when the article changed after it was published. */
export function readingHtml(p, text, updated){
  const layout = LAYOUTS[(p.id - 1) % 4];
  const { out, heads } = blocks(text);
  const [prog, url, facts] = PROGRAMMES[p.cat];
  const offer = `<aside class="offer"><small>Go further</small><h3>${prog}</h3><p>${facts.map(([k, v]) => `${k}: ${v}`).join('<br>')}</p><a class="pill" href="/course/${url}" target="_blank" rel="noopener">Open course page ↗</a></aside>`;
  const toc = heads.length > 1 ? `<nav class="toc" aria-label="In this article"><b>In this article</b>${heads.map((h, i) => `<button type="button" data-goto="s${i + 1}">${inline(h)}</button>`).join('')}</nav>` : '';
  // the course card moves with the layout: in the side rail, midway through the text, or at the end
  if (layout === 'banner') { const h = out.map((b, i) => b.startsWith('<h2') ? i : -1).filter(i => i >= 0); out.splice(h[2] ?? out.length, 0, offer); }
  else if (layout !== 'split') out.push(offer);
  const body = `<article class="prose">${layout === 'banner' ? toc : ''}${out.join('')}</article>`;
  const rail = layout === 'banner' ? '' : `<div class="rail">${toc}${layout === 'split' ? offer : ''}</div>`;
  const words = `<span class="tag">${p.cat}</span><h1>${esc(p.title)}</h1><p class="stand">${esc(p.sum)}</p><span class="meta">By SkillSync Infinity · ${p.date} · ${p.min} min read${updated ? ` · Updated ${updated}` : ''}</span>`;
  const cover = `<div class="rcover">${art(p, 'big')}</div>`;
  const head = {
    classic: `<header class="wrap rhead">${words}</header><div class="wrap">${cover}</div>`,
    split: `<header class="wrap rhead"><div>${words}</div>${cover}</header>`,
    banner: `<header class="rhead band ${['', 'lilac', 'paper-tone'][p.id % 3]}"><div class="wrap">${words}</div></header><div class="wrap">${cover}</div>`,
    cover: `<div class="wrap">${cover}</div><header class="wrap rhead">${words}</header>`
  }[layout];
  const at = POSTS.indexOf(p), prev = POSTS[at - 1], next = POSTS[at + 1];
  const related = [...POSTS.slice(at + 1), ...POSTS.slice(0, at)].sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 3);
  return `
  <div class="v-${layout}">
    <div class="wrap crumbs"><a href="/blog#library">← All articles</a><a href="/blog#${key(p.cat)}">${p.cat}</a></div>
    ${head}
    <div class="wrap rbody">${layout === 'split' ? body + rail : rail + body}</div>
    <section class="after"><div class="wrap"><h2>Read next</h2>
      <div class="three">${related.map(q => card(q, '', true)).join('')}</div>
      <div class="pager">${prev ? `<a class="pill" href="/blog/${prev.slug}" data-hash="read/${prev.slug}">← Newer article</a>` : '<span></span>'}${next ? `<a class="pill" href="/blog/${next.slug}" data-hash="read/${next.slug}">Older article →</a>` : ''}</div>
    </div></section>
  </div>`;
}

/** The "In this article" buttons. */
export function wireReading(view){
  view.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => document.getElementById(b.dataset.goto).scrollIntoView());
}

/** The article's questions and answers as plain text, for the structured data. */
export function articleFaq(text: string): [string, string][] {
  const plain = t => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '');
  return [...text.matchAll(/^\? (.+)\n(.+)$/gm)].map(m => [plain(m[1]), plain(m[2])]);
}

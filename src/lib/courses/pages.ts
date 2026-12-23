// @ts-nocheck
/* The HTML of /skill-sprints and /pay-after-placement. Everything they say about a course comes from data/courses.ts,
   so a changed fee or condition shows here too. */
import { C, CATS, art, buyHtml, byHtml, card, courseBySlug, dockHtml, esc, wa } from "./template";

const crumbs = name => `<div class="wrap dcrumbs"><nav aria-label="Breadcrumb"><a href="/courses">Courses</a><span>/</span><b>${esc(name)}</b></nav><a href="/courses">← All courses</a></div>`;
const faqHtml = faq => `<section class="blk faq"><h2>Common questions</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
const ticks = items => `<ul class="learn2">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

/* ── weekend skill sprints ── */
export const SPRINTS = C.filter(c => c.kind === 'sprint');
const [first] = SPRINTS;
/** The questions every sprint answers in the same words. */
export const SPRINT_FAQ = first.faq.filter(([q, a]) => SPRINTS.every(c => c.faq.some(f => f[0] === q && f[1] === a)));

export function sprintsHtml() {
  const topics = CATS.map(t => ({ ...t, list: SPRINTS.filter(c => c.cat === t.n) })).filter(t => t.list.length);
  return `
  <div class="v-ref">
    ${crumbs('Weekend Skill Sprints')}
    <div class="wrap"><div class="main">
      <div class="lead">${byHtml.replace('A course by', 'Courses by')}<h1>Weekend Skill Sprints</h1>
        <p class="stand">${SPRINTS.length} short courses, each on one skill, taught live online on weekends by industry trainers. Pick a skill, build a project with it and finish with a certificate.</p></div>
      <section class="blk"><h2>What every sprint has in common</h2>${ticks([
        `Fee: ${first.fee.toLowerCase()} per skill`, `Length: ${first.hours}`, `Class mode: ${first.fmt.toLowerCase()}`,
        first.cert, first.note, first.feeNote])}</section>
      <section class="blk"><h2>Choose a topic</h2><div class="roles">${topics.map(t => `<a href="#${t.k}" style="display:inline-flex"><span>${esc(t.n)} (${t.list.length})</span></a>`).join('')}</div></section>
    </div></div>
    ${topics.map(t => `<section class="all" id="${t.k}"><div class="wrap"><header style="margin-bottom:30px"><h2>${esc(t.n)}</h2></header><div class="grid">${t.list.map(card).join('')}</div></div></section>`).join('')}
    <section class="afterc"><div class="wrap">${faqHtml(SPRINT_FAQ)}
      <div class="pager"><a class="pill outline" href="${wa("Hi SkillSync Infinity, I'd like help choosing a weekend sprint")}" target="_blank" rel="noopener">Ask us on WhatsApp</a><a class="pill outline" href="/courses#programmes">Longer programmes →</a></div>
    </div></section>
  </div>`;
}

/* ── pay after placement ── */
const res = courseBySlug('digital-marketing-ai');
const answer = q => {
  const hit = res.faq.find(f => f[0] === q);
  if (!hit) throw new Error(`/pay-after-placement needs the question "${q}" in the Residency's FAQ (data/courses.ts)`);
  return hit;
};
const MEANS = answer('What does pay-after-placement mean?'), RULES = answer('What are the programme conditions?');
export const PAP_FAQ = [
  MEANS, RULES,
  ['Which course has pay after placement?', `The ${res.title}, a ${res.hours.replace(' weeks', '-week')} live online programme.`],
  answer('Is there a job guarantee?'), answer('Are instalments available?')
];

export function papHtml() {
  // "85%+ attendance, all 6 projects …, and 100% …" → one line each
  const rules = RULES[1].replace(/\.$/, '').split(/, (?:and )?/).map(t => t[0].toUpperCase() + t.slice(1));
  return `
  <div class="v-ref">
    ${crumbs('Pay after placement')}
    <div class="wrap cols2"><div class="main">
      <div class="cover">${art(res)}<div class="tags"><span>Live online</span><span>Programme</span><span>Certificate included</span></div></div>
      <div class="lead">${byHtml}<h1>Pay after placement</h1>
        <p class="stand">On the ${esc(res.title)}, part of the fee is paid after you are placed in a qualifying role. It is a way of paying the fee. It is not a job guarantee.</p></div>
      <section class="blk"><h2>How it works</h2><p>${esc(MEANS[1])}</p></section>
      <section class="blk"><h2>The programme conditions</h2>${ticks(rules)}</section>
      <section class="blk"><h2>Ask for these in writing before you enrol</h2><div class="faq"><p>Terms like these differ from one course to the next. Ask us on the counselling call, and ask any other provider you are comparing.</p></div>
        <ul class="learn2" style="margin-top:18px">${['The total fee, and how much of it is paid after placement', 'How long the placement period is and when it starts', 'What happens to the rest of the fee if you are not placed', 'Whether a job you find yourself counts', 'What happens if you lose or leave the job', 'Whether the EMI involves a loan, and who the lender is'].map(t => `<li>${t}</li>`).join('')}</ul></section>
      <section class="blk"><h2>The programme behind it</h2><p>${esc(res.tag)}</p>
        <ul class="learn2" style="margin:18px 0 22px">${res.mods.map(m => `<li>${esc(m[0])}</li>`).join('')}</ul>
        <a class="pill" href="/course/${res.slug}">See the full programme</a></section>
      ${faqHtml(PAP_FAQ)}
      <p class="fine">Comparing providers? Read <a href="/blog/pay-after-placement-digital-marketing-courses-india" style="text-decoration:underline">our guide to pay after placement courses in India</a>.</p>
    </div>${buyHtml(res)}</div>
  </div>
  ${dockHtml(res)}`;
}

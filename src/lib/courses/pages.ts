// @ts-nocheck
/* The HTML of /skill-sprints and /pay-after-placement. What the sprints page and the fee cards say about a course comes
   from data/courses.ts, so a changed fee shows here too. */
import { batchNote } from "@/data/courses";
import { C, CATS, art, buyHtml, byHtml, card, courseBySlug, dockHtml, esc, wa } from "./template";

const crumbs = name => `<div class="wrap dcrumbs"><nav aria-label="Breadcrumb"><a href="/courses">Courses</a><span>/</span><b>${esc(name)}</b></nav><a href="/courses">← All courses</a></div>`;
const faqHtml = faq => `<section class="blk faq"><h2>Common questions</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
const ticks = items => `<ul class="learn2">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

/* ── weekend skill sprints ── */
export const SPRINTS = C.filter(c => c.kind === 'sprint');
const [first] = SPRINTS;
/** The lowest sprint fee; some topics cost more. */
export const SPRINT_FEE_FROM = SPRINTS.reduce((a, b) => (b.feeNum < a.feeNum ? b : a)).fee;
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
        `Fee: from ${SPRINT_FEE_FROM} per skill`, `Length: ${first.hours}`, `Class mode: ${first.fmt.toLowerCase()}`,
        first.cert, batchNote(first), first.feeNote].filter(Boolean))}</section>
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
/** The wording on this page is fixed text, agreed with the business. If the Residency's terms change in data/courses.ts, change them here too. */
export const PAP_FAQ: [string, string][] = [
  ['What does pay after placement mean?', 'Part of the course fee is paid only after you get a qualifying job. Here that means a full-time marketing job or paid marketing internship of at least ₹2.5 LPA, if you meet the programme conditions.'],
  ['Do I pay anything before placement?', 'Yes. Part of the fee is paid when you join. Ask for the exact split on the counselling call. The conditions are set out in the written enrolment terms you get before you pay.'],
  ['Is this a job guarantee?', 'No. The programme offers placement support, not a guarantee.'],
  ['Is pay after placement available on every course?', 'No. It applies to the AI Performance Marketing Residency only.'],
  ['Are software or data courses included?', 'No. This is a digital marketing course.'],
  ['Are instalments available?', 'Yes, EMI is available. Ask on the counselling call.']
];
const PAP_STEPS = [
  'You join the Residency and pay the first part of the fee.',
  'You train for 16 weeks, about 12 hours a week, on real Meta and Google campaigns.',
  'You complete the programme conditions and attend the interviews arranged for you.',
  'You pay the rest after you are placed in a full-time marketing job or paid marketing internship of at least ₹2.5 LPA.'
];
const PAP_RULES = ['85% or more attendance', 'All 6 projects submitted', '80% or more on each of the three practical tests', '100% attendance at arranged interviews'];

export function papHtml() {
  return `
  <div class="v-ref">
    ${crumbs('Pay after placement')}
    <div class="wrap cols2"><div class="main">
      <div class="cover">${art(res)}<div class="tags"><span>Live online</span><span>Programme</span><span>Certificate included</span></div></div>
      <div class="lead">${byHtml}<h1>Pay after placement course in digital marketing</h1>
        <p class="stand">The AI Performance Marketing Residency is a 16-week live online course. You pay part of the fee when you join and part after you are placed in a qualifying role. It is a way of paying the fee, not a job guarantee.</p></div>
      <section class="blk"><h2>How it works</h2><ol class="steps">${PAP_STEPS.map(t => `<li>${t}</li>`).join('')}</ol></section>
      <section class="blk"><h2>The programme conditions</h2>${ticks(PAP_RULES)}</section>
      <section class="blk"><h2>What you learn</h2><div class="words"><p>Seven modules: marketing foundations and research; offers, landing pages and AI creative; Meta Ads; Google Ads; tracking, analytics and automation; a real-business residency with a capstone; and a placement sprint. You finish with 6 live projects, a capstone and an employer demo day.</p></div>
        <a class="pill" href="/course/${res.slug}" style="margin-top:22px">See the full programme</a></section>
      <section class="blk words"><h2>Pay after placement course in Bangalore</h2><p>SkillSync Infinity is based in Bengaluru, with its office in Rajajinagar. All Residency classes are live online, so you can join from anywhere in the city, or from elsewhere in India, without travelling.</p></section>
      <section class="blk"><h2>Ask for these in writing before you enrol</h2><div class="faq"><p>Terms like these differ from one course to the next. Ask us on the counselling call, and ask any other provider you are comparing.</p></div>
        <ul class="learn2" style="margin-top:18px">${['The total fee, and how much of it is paid after placement', 'How long the placement period is and when it starts', 'What happens to the rest of the fee if you are not placed', 'Whether a job you find yourself counts', 'What happens if you lose or leave the job', 'Whether the EMI involves a loan, and who the lender is'].map(t => `<li>${t}</li>`).join('')}</ul></section>
      ${faqHtml(PAP_FAQ)}
      <p class="fine">Comparing providers? Read <a href="/blog/pay-after-placement-digital-marketing-courses-india" style="text-decoration:underline">our guide to pay after placement courses in India</a>.</p>
    </div>${buyHtml({ ...res, feeLink: null })}</div>
  </div>
  ${dockHtml(res)}`;
}

import type { AreaId } from "@/lib/careers/schema";

/* Words and facts for the careers page. Edit here; the components only draw them. */

/** Open roles. Leave this empty and the page shows only the areas we hire in plus the open application.
    Add an entry and it appears as a card; "Apply" opens the form with that area chosen.
    Example:
    { id: "digital-marketing-trainer", title: "Digital Marketing Trainer", area: "teaching", type: "Full time", place: "Bengaluru",
      summary: "Teach our live Digital Marketing batches and mentor learners through real client projects." } */
export interface Opening {
  id: string;
  title: string;
  area: AreaId;
  type: string;
  place: string;
  summary: string;
}
export const OPENINGS: Opening[] = [];

/* A line for each area on the page, in the same order as the form. */
export const AREA_NOTES: Record<AreaId, string> = {
  teaching: "Practitioners who can teach what they do, live, and guide learners through real projects.",
  admissions: "People who listen well and can point a learner to the programme that actually fits.",
  marketing: "Search, social, paid ads and AI automation, for our own growth and for client businesses.",
  content: "Visuals, video and writing that make practical skills easy to understand.",
  tech: "Building the learning platform, the website and the tools the team works with.",
  ops: "Running batches, partners and the team behind them so everything works on time.",
  intern: "Learn on real work while you study, alongside the people doing it.",
  other: "Not on this list? Tell us what you would do and we will keep it in mind as we grow.",
};

/* What we care about, taken from how we describe ourselves on the About page. */
export const VALUES: { title: string; text: string }[] = [
  { title: "Practical over theory", text: "We teach the skills companies hire for, and we teach them by doing." },
  { title: "Careers, not just courses", text: "The strongest careers aren’t just studied, they’re built. Everything we do points at that." },
  { title: "Founder-led and small", text: "A founder-led team across operations, marketing, people and sales, close to the work." },
];

export const CAREERS_FAQ: [string, string][] = [
  [
    "What can I upload as my resume?",
    "A PDF, DOC or DOCX file up to 5 MB. A PDF keeps your layout exactly as you made it.",
  ],
  [
    "I don’t see a role that fits me.",
    "Choose “Something else” in the form and tell us what you would do. We hire as we grow, so a good fit today can become a role later.",
  ],
  [
    "What happens after I apply?",
    "Your answers and resume are emailed straight to our team. If there is a fit, someone will contact you on the email or phone number you shared.",
  ],
  [
    "I’m still studying. Can I apply?",
    "Yes. Choose Internship and add your college and graduation year.",
  ],
];

/* Photos floating in the careers hero. Swap src for any picture in /public (portrait or landscape both work, the
   frame crops it). The first two sit in tall frames, the third in the round one. */
export const HERO_PHOTOS: { src: string; width: number; height: number }[] = [
  { src: "/about-images/live-class.webp", width: 560, height: 373 },
  { src: "/about-images/learners.webp", width: 620, height: 413 },
  { src: "/about-images/workshop.webp", width: 620, height: 465 },
];

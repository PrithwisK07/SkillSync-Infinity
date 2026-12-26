/* The contact form's fields, options and validation. Shared by the form (browser) and /api/contact (server),
   so the rules are written once and the server never trusts the browser. */

export type EnquiryType = "course" | "agency" | "other";

export const ENQUIRY_TYPES: { id: EnquiryType; label: string; hint: string }[] = [
  { id: "course", label: "Course admissions", hint: "Fees, batches, which programme fits" },
  { id: "agency", label: "Marketing for my business", hint: "Search, social and paid ads" },
  { id: "other", label: "Partnerships and other", hint: "Colleges, hiring, media, trainers" },
];

export const WHO_OPTIONS = ["Student / fresher", "Working professional", "Business owner / founder", "Career switcher", "Freelancer"];
export const CALL_TIMES = ["Morning (9 to 12)", "Afternoon (12 to 4)", "Evening (4 to 6)", "Any time"];
export const AGENCY_SERVICES = ["Search and SEO", "Social media", "Paid ads (Meta and Google)", "Website", "AI automation", "Not sure yet"];
export const AGENCY_BUDGETS = ["Under ₹25,000 a month", "₹25,000 to ₹75,000", "₹75,000 to ₹2 lakh", "Above ₹2 lakh", "Not sure yet"];
export const OTHER_TOPICS = ["College or campus partnership", "Hiring our learners", "Teaching with us", "Media or speaking", "Something else"];

export interface ContactPayload {
  type: EnquiryType;
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
  /* course */
  program?: string;
  who?: string;
  callTime?: string;
  /* agency */
  company?: string;
  website?: string;
  services?: string[];
  budget?: string;
  /* other */
  topic?: string;
  /* anti-spam: a real visitor never fills this in */
  trap?: string;
  /* where the visitor came from */
  page?: string;
  campaign?: string;
  /* how the visitor found the site: lib/first-source.ts */
  source?: string;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* a web address where a name should be: "B.Com" and "Dr." are fine */
export const LINK = /:\/\/|www\.|[<>]|[a-z0-9-]{3,}\.(com|net|org|info|biz|io|co|in|ru|xyz|top|site|online|shop|link|click)\b/i;

/** Digits only, dropping a leading +91 / 91 / 0 so "+91 98673 94303" and "098673 94303" compare the same. */
export function phoneDigits(raw: string): string {
  const d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}

export function validate(p: Partial<ContactPayload>): FieldErrors {
  const e: FieldErrors = {};
  const type = p.type;
  if (type !== "course" && type !== "agency" && type !== "other") e.type = "Choose what this is about.";

  const name = (p.name || "").trim();
  if (name.length < 2) e.name = "Please tell us your name.";
  else if (name.length > 80) e.name = "That name is too long.";
  else if (LINK.test(name)) e.name = "Please enter just your name, without a link.";

  const digits = phoneDigits(p.phone || "");
  if (!digits) e.phone = "Add the number we can call or WhatsApp.";
  else if (digits.length < 8 || digits.length > 15 || /^(\d)\1+$/.test(digits)) e.phone = "This doesn't look like a real phone number.";
  else if (digits.length === 10 && !/^[6-9]/.test(digits) && !(p.phone || "").trim().startsWith("+")) e.phone = "Indian mobile numbers start with 6, 7, 8 or 9.";

  const email = (p.email || "").trim();
  const emailNeeded = type === "agency" || type === "other";
  if (!email && emailNeeded) e.email = "We reply by email to this kind of enquiry, so please add one.";
  else if (email && (!EMAIL.test(email) || email.length > 120)) e.email = "Check the email address.";

  if (type === "course" && !(p.program || "").trim()) e.program = "Pick a programme, or choose “Not sure yet”.";
  if (type === "agency" && !(p.services && p.services.length)) e.services = "Pick at least one service.";
  if (type === "other" && !(p.topic || "").trim()) e.topic = "Pick the closest topic.";

  const site = (p.website || "").trim();
  if (site && !/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(site)) e.website = "That doesn't look like a web address.";

  const msg = (p.message || "").trim();
  if (type !== "course" && msg.length < 10) e.message = "A line or two about what you need helps us reply properly.";
  if (msg.length > 2000) e.message = "Please keep this under 2,000 characters.";

  if (!p.consent) e.consent = "Please agree so we can contact you.";
  return e;
}

/** The server's clean copy: only known fields, trimmed, capped. Anything else the browser sent is dropped. */
export function clean(p: Partial<ContactPayload>): ContactPayload {
  /* one line unless told otherwise: stray line breaks cannot reach an email header */
  const s = (v: unknown, n = 200, multi = false) => (typeof v === "string" ? (multi ? v : v.replace(/\s+/g, " ")).trim().slice(0, n) : "");
  const list = (v: unknown, allowed: string[]) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && allowed.includes(x)) : []);
  const type: EnquiryType = p.type === "agency" || p.type === "other" ? p.type : "course";
  return {
    type,
    name: s(p.name, 80),
    phone: s(p.phone, 24),
    email: s(p.email, 120),
    message: s(p.message, 2000, true),
    consent: p.consent === true,
    program: s(p.program),
    who: WHO_OPTIONS.includes(s(p.who)) ? s(p.who) : "",
    callTime: CALL_TIMES.includes(s(p.callTime)) ? s(p.callTime) : "",
    company: s(p.company, 120),
    website: s(p.website, 160),
    services: list(p.services, AGENCY_SERVICES),
    budget: AGENCY_BUDGETS.includes(s(p.budget)) ? s(p.budget) : "",
    topic: OTHER_TOPICS.includes(s(p.topic)) ? s(p.topic) : "",
    trap: s(p.trap, 50),
    page: s(p.page, 120),
    campaign: s(p.campaign, 200),
    source: /^(utm_|first: )/.test(s(p.source)) ? s(p.source, 700) : "",
  };
}

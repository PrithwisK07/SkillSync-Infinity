/* The careers form: areas, options, resume rules and validation. Shared by the form (browser) and
   /api/careers (server), so the rules are written once and the server never trusts the browser. */

export type AreaId = "teaching" | "admissions" | "marketing" | "content" | "tech" | "ops" | "intern" | "other";

export const AREAS: { id: AreaId; label: string; hint: string }[] = [
  { id: "teaching", label: "Teaching and mentoring", hint: "Run live classes and guide learners" },
  { id: "admissions", label: "Admissions and counselling", hint: "Help people choose the right programme" },
  { id: "marketing", label: "Marketing and growth", hint: "Search, social, paid ads and automation" },
  { id: "content", label: "Design and content", hint: "Visuals, video and writing" },
  { id: "tech", label: "Engineering and product", hint: "Build the platform and tools" },
  { id: "ops", label: "Operations and people", hint: "Keep batches, partners and the team running" },
  { id: "intern", label: "Internship", hint: "Learn on real work while you study" },
  { id: "other", label: "Something else", hint: "Tell us what you would do" },
];

/* chips shown for the areas that have a toolbox */
export const TOOLS: Partial<Record<AreaId, string[]>> = {
  marketing: ["Meta Ads", "Google Ads", "SEO", "Email and WhatsApp", "n8n and automation", "Analytics"],
  content: ["Figma and Canva", "Video editing", "Copywriting", "Social media", "Motion graphics"],
  tech: ["React and Next.js", "Python", "Node.js", "AI and LLM tools", "Data and ML", "Cloud (AWS)"],
};

export const EXPERIENCE = ["Fresher", "Under 1 year", "1 to 3 years", "3 to 5 years", "5+ years"];
export const GRAD_YEARS = ["2026", "2027", "2028", "2029", "Already graduated"];

/* ───────── the resume ───────── */
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_EXTS = ["pdf", "doc", "docx"] as const;
export type ResumeExt = (typeof RESUME_EXTS)[number];
export const RESUME_ACCEPT = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function resumeExt(name: string): ResumeExt | null {
  const e = name.toLowerCase().split(".").pop() || "";
  return (RESUME_EXTS as readonly string[]).includes(e) ? (e as ResumeExt) : null;
}

export const prettySize = (n: number) =>
  n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, "")} MB`;

/** The message to show when a file will not do, or null when it is fine. */
export function resumeProblem(file: { name: string; size: number }): string | null {
  if (!resumeExt(file.name)) {
    const ext = file.name.includes(".") ? `.${file.name.split(".").pop()}` : "That";
    return `${ext} files aren’t accepted. Please upload a PDF, DOC or DOCX.`;
  }
  if (file.size === 0) return "That file looks empty. Please choose another.";
  if (file.size > RESUME_MAX_BYTES) return `That file is ${(Math.ceil((file.size / 1048576) * 10) / 10).toFixed(1)} MB. The limit is ${prettySize(RESUME_MAX_BYTES)}.`;
  return null;
}

/** The server also checks the contents, so a renamed file cannot slip through as a resume. */
export function resumeLooksReal(ext: ResumeExt, bytes: Buffer): boolean {
  const head = bytes.subarray(0, 2048);
  const at = (...b: number[]) => b.every((v, i) => head[i] === v);
  if (ext === "pdf") return new TextDecoder("latin1").decode(head.slice(0, 1024)).includes("%PDF-");
  if (ext === "docx") return at(0x50, 0x4b, 0x03, 0x04) && bytes.includes("word/"); // a zip with a Word document in it
  return at(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1); // legacy .doc
}

/* ───────── the answers ───────── */
export interface ApplicationPayload {
  area: AreaId;
  position: string; // a listed opening the visitor chose, if any
  name: string;
  phone: string;
  email: string;
  experience: string;
  link: string;
  note: string;
  consent: boolean;
  /* by area */
  subject: string; // teaching
  languages: string; // admissions
  tools: string[]; // marketing, content, tech
  college: string; // intern
  gradYear: string; // intern
  role: string; // other
  trap: string;
  page: string;
  campaign: string;
}
export type FieldErrors = Partial<Record<keyof ApplicationPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* a web address where a name should be: "B.Com" and "Dr." are fine */
const LINK = /:\/\/|www\.|[<>]|[a-z0-9-]{3,}\.(com|net|org|info|biz|io|co|in|ru|xyz|top|site|online|shop|link|click)\b/i;
export const areaLabel = (id: string) => AREAS.find(a => a.id === id)?.label || id;

export function phoneDigits(raw: string): string {
  const d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) return d.slice(2);
  if (d.length === 11 && d.startsWith("0")) return d.slice(1);
  return d;
}

export function validate(p: Partial<ApplicationPayload>): FieldErrors {
  const e: FieldErrors = {};
  if (!AREAS.some(a => a.id === p.area)) e.area = "Choose where you would like to work.";

  const name = (p.name || "").trim();
  if (name.length < 2) e.name = "Please tell us your name.";
  else if (name.length > 80) e.name = "That name is too long.";
  else if (LINK.test(name)) e.name = "Please enter just your name, without a link.";

  const digits = phoneDigits(p.phone || "");
  if (!digits) e.phone = "Add the number we can call or WhatsApp.";
  else if (digits.length < 8 || digits.length > 15 || /^(\d)\1+$/.test(digits)) e.phone = "This doesn't look like a real phone number.";
  else if (digits.length === 10 && !/^[6-9]/.test(digits) && !(p.phone || "").trim().startsWith("+")) e.phone = "Indian mobile numbers start with 6, 7, 8 or 9.";

  const email = (p.email || "").trim();
  if (!email) e.email = "We will reply to this address, so please add it.";
  else if (!EMAIL.test(email) || email.length > 120) e.email = "Check the email address.";

  if (p.area === "teaching" && !(p.subject || "").trim()) e.subject = "Tell us what you would teach or mentor.";
  if (p.area === "intern") {
    if (!(p.college || "").trim()) e.college = "Add your college or university.";
    if (!(p.gradYear || "").trim()) e.gradYear = "Pick your graduation year.";
  }
  if (p.area === "other" && (p.role || "").trim().length < 3) e.role = "Tell us what kind of work you have in mind.";

  const link = (p.link || "").trim();
  if (link && !/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(link)) e.link = "That doesn't look like a web address.";

  if ((p.note || "").trim().length > 1500) e.note = "Please keep this under 1,500 characters.";
  if (!p.consent) e.consent = "Please agree so we can use your details to consider you.";
  return e;
}

/** The server's clean copy: only known fields, trimmed, capped. */
export function clean(p: Partial<ApplicationPayload>): ApplicationPayload {
  /* one line unless told otherwise: stray line breaks in a name or link cannot reach an email header */
  const s = (v: unknown, n = 200, multi = false) => (typeof v === "string" ? (multi ? v : v.replace(/\s+/g, " ")).trim().slice(0, n) : "");
  const area: AreaId = AREAS.some(a => a.id === p.area) ? (p.area as AreaId) : "other";
  const allowedTools = TOOLS[area] || [];
  return {
    area,
    position: s(p.position, 100),
    name: s(p.name, 80),
    phone: s(p.phone, 24),
    email: s(p.email, 120),
    experience: EXPERIENCE.includes(s(p.experience)) ? s(p.experience) : "",
    link: s(p.link, 200),
    note: s(p.note, 1500, true),
    consent: p.consent === true,
    subject: s(p.subject, 120),
    languages: s(p.languages, 120),
    tools: Array.isArray(p.tools) ? p.tools.filter((x): x is string => typeof x === "string" && allowedTools.includes(x)) : [],
    college: s(p.college, 120),
    gradYear: GRAD_YEARS.includes(s(p.gradYear)) ? s(p.gradYear) : "",
    role: s(p.role, 120),
    trap: s(p.trap, 50),
    page: s(p.page, 120),
    campaign: s(p.campaign, 200),
  };
}

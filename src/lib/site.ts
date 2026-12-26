/** Single source of truth for site-wide SEO facts. Set NEXT_PUBLIC_SITE_URL in the environment for another domain. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://skillsyncinfinity.com").replace(/\/$/, "");
export const SITE_NAME = "SkillSync Infinity";
export const SITE_TAGLINE = "Edtech platform and digital marketing agency";

/** The registered company, as on the Certificate of Incorporation. */
export const COMPANY = {
  legalName: "SkillSync Infinity (OPC) Private Limited",
  cin: "U62099KA2026OPC232802",
  street: "38, 1st Floor, Ashwini Layout, 2nd Main, Ejipura",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560047",
} as const;

/** Where the team works and visitors can go. The registered office above is the company's legal address. */
export const CORPORATE_OFFICE = {
  street: "3rd Floor, 24, 5th Cross Road, SSI Industrial Area, Rajajinagar",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560010",
} as const;

export const GA_ID = "G-J16S6VJVWY";
/* Ad tags load only when an ID is filled in. */
export const META_PIXEL_ID: string = "1614817430677272";
export const ADS_ID: string = ""; // Google Ads, "AW-..."

export const CONTACT = {
  email: "enquiry@skillsyncinfinity.com",        // enquiries, admissions, general contact
  careersEmail: "hr@skillsyncinfinity.com",       // job applications
  phone: "+91 98673 94303",
  telephone: "+919867394303",
} as const;

export const SOCIAL = [
  "https://www.linkedin.com/company/skillsyncinfinity/",
  "https://www.instagram.com/skillsync_infinity/",
  "https://www.facebook.com/skillsyncinfinity",
  "https://www.youtube.com/@skillsyncinfinity",
];

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** "4 Dec 2026" -> "2026-12-04" (UTC, so the date never shifts with the build machine's time zone). */
export function isoDate(label: string): string {
  const m = /^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/.exec(label.trim());
  if (!m) return "";
  const mon = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(m[2].toLowerCase());
  if (mon < 0) return "";
  return `${m[3]}-${String(mon + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

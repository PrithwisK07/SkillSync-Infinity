/* Remembers how this visitor first found the site, so an enquiry can say it. Kept in their own browser and sent only with
   an enquiry or a brochure request. The storage name and format are the old site's, so visitors it recorded still count. */
import { SITE_URL } from "@/lib/site";

const KEY = "ssi_first_touch";
const KEEP_MS = 90 * 24 * 60 * 60 * 1000;

interface First {
  /** when it was noted */
  t: number;
  /** the other site's name only, never the full address */
  ref: string;
  utm: string;
  /** the first page opened, without anything after a "?" */
  landing: string;
}

/** Used when the browser does not allow storage; lasts until the page is reloaded. */
let memory: First | null = null;

/** Keeps the characters real tags use. A tag with an @ could be someone's email address, so it is dropped. */
const tidy = (v: unknown, max: number, extra = "") =>
  typeof v === "string" && !v.includes("@") ? v.replace(new RegExp(`[^\\p{L}\\p{N} ._+:${extra}-]`, "gu"), "").trim().slice(0, max) : "";

function tags(search: string): string {
  const q = new URLSearchParams(search);
  return ["utm_source", "utm_medium", "utm_campaign"]
    .map(k => [k, tidy(q.get(k), 60)])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .join("&");
}

function read(): First | null {
  try {
    const f = JSON.parse(localStorage.getItem(KEY) || "null");
    const age = Date.now() - f?.t;
    if (age >= 0 && age < KEEP_MS) return { t: f.t, ref: tidy(f.ref, 80, "()"), utm: tidy(f.utm, 220, "=&"), landing: tidy(f.landing, 100, "/%") };
    localStorage.removeItem(KEY); // too old, so it does not stay in the browser
  } catch {
    /* storage blocked or unreadable */
  }
  return memory;
}

/** Called once per page load. Deletes a record older than 90 days; does nothing else if the first visit is already known. */
export function rememberFirstSource() {
  if (window.top !== window || read()) return; // the home page shows other pages in iframes: those are not visits
  let ref = "";
  try {
    ref = new URL(document.referrer).hostname.replace(/^www\./, "");
  } catch {
    /* no referring site */
  }
  // Arrived from one of our own pages: the real first source is not known, so note nothing.
  const own = new URL(SITE_URL).hostname.replace(/^www\./, "");
  if (ref && (ref === location.hostname.replace(/^www\./, "") || ref === own || ref.endsWith(`.${own}`))) return;
  memory = { t: Date.now(), ref: tidy(ref, 80) || "(direct)", utm: tags(location.search), landing: tidy(location.pathname, 100, "/%") };
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    /* storage blocked: memory will do */
  }
}

/** For the sheet's Campaign column, like the old site's rows: "utm_source=x | first: google.com (utm_source=y) > /page". */
export function visitSource(): string {
  try {
    const now = tags((window.top ?? window).location.search);
    const f = read();
    return [now, f && `first: ${f.ref}${f.utm && ` (${f.utm})`} > ${f.landing}`].filter(Boolean).join(" | ");
  } catch {
    return ""; // never in the way of a form
  }
}

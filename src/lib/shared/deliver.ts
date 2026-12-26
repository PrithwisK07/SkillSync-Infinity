/* Sends one form message to the team: an email through Web3Forms, a row in the leads sheet, or both.
   The settings are described in app/api/contact/route.ts. */
import { sheetSafe } from "@/lib/shared/form-guard";

interface Message {
  subject: string;
  replyTo?: string;
  /** the lines of the email */
  fields: Record<string, unknown>;
  /** the columns of the leads sheet */
  row: Record<"form" | "name" | "phone" | "email" | "program" | "goal" | "message" | "page" | "campaign", string>;
}

/** "ok" once at least one destination has accepted it: one is enough for the team to have it. */
export async function deliver(m: Message): Promise<"ok" | "not_configured" | "send_failed"> {
  const key = process.env.WEB3FORMS_ACCESS_KEY;
  const sheet = process.env.LEADS_SHEET_URL;
  if (!key && !sheet) return "not_configured";

  const jobs: Promise<boolean>[] = [];
  if (key) {
    jobs.push(
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: m.subject, from_name: "SkillSync website", replyto: m.replyTo || undefined, ...m.fields }),
        signal: AbortSignal.timeout(10_000),
      })
        .then(async r => r.ok && (await r.json().catch(() => ({}))).success !== false)
        .catch(() => false),
    );
  }
  if (sheet) {
    const row = Object.fromEntries(Object.entries(m.row).map(([k, v]) => [k, sheetSafe(v)]));
    jobs.push(
      fetch(sheet, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ token: process.env.LEADS_SHEET_TOKEN || "", ...row }),
        redirect: "follow",
        signal: AbortSignal.timeout(10_000),
      })
        .then(r => r.ok)
        .catch(() => false),
    );
  }
  return (await Promise.all(jobs)).some(Boolean) ? "ok" : "send_failed";
}

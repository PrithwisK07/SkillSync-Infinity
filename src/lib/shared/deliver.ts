/* Sends one form message to the team: an email from our mailbox, plus Web3Forms and the leads sheet where set.
   The settings are described in app/api/contact/route.ts and lib/shared/mail.ts. */
import { sheetSafe } from "@/lib/shared/form-guard";
import { mailReady, sendMail } from "@/lib/shared/mail";
import { CONTACT } from "@/lib/site";

interface Message {
  subject: string;
  /** the visitor's address, if they gave one */
  replyTo?: string;
  /** the lines of the email */
  fields: Record<string, string>;
  /** the columns of the leads sheet */
  row: Record<"form" | "name" | "phone" | "email" | "program" | "goal" | "message" | "page" | "campaign", string>;
}

/** "ok" once at least one destination has accepted it: one is enough for the team to have it. */
export async function deliver(m: Message): Promise<"ok" | "not_configured" | "send_failed"> {
  const key = process.env.WEB3FORMS_ACCESS_KEY;
  const sheet = process.env.LEADS_SHEET_URL;
  const mail = mailReady();
  if (!mail && !key && !sheet) return "not_configured";

  // Which route failed, and nothing about the visitor.
  const failed = (route: string, why: unknown) => {
    console.error(`[${route}] not sent:`, why);
    return false;
  };
  const jobs: Promise<boolean>[] = [];
  if (mail) {
    jobs.push(
      sendMail({
        from: "SkillSync website",
        to: process.env.LEADS_TO || CONTACT.email,
        replyTo: m.replyTo ? { name: m.row.name, address: m.replyTo } : undefined,
        subject: m.subject,
        heading: m.subject,
        rows: Object.entries(m.fields),
      }),
    );
  }
  if (key) {
    jobs.push(
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: m.subject, from_name: "SkillSync website", replyto: m.replyTo || undefined, ...m.fields }),
        signal: AbortSignal.timeout(10_000),
      })
        .then(async r => (r.ok && (await r.json().catch(() => ({}))).success !== false) || failed("web3forms", r.status))
        .catch(e => failed("web3forms", e?.name)),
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
        .then(r => r.ok || failed("sheet", r.status))
        .catch(e => failed("sheet", e?.name)),
    );
  }
  return (await Promise.all(jobs)).some(Boolean) ? "ok" : "send_failed";
}

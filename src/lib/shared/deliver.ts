/* Sends one form message to the team: an email from our mailbox, plus Web3Forms and the leads sheet where set.
   The settings are described in app/api/contact/route.ts and lib/shared/mail.ts. */
import { after } from "next/server";
import { mailReady, sendMail } from "@/lib/shared/mail";
import { addRow, sheetReady, type SheetRow } from "@/lib/shared/sheet";
import { CONTACT } from "@/lib/site";

interface Message {
  subject: string;
  /** the visitor's address, if they gave one */
  replyTo?: string;
  /** the lines of the email */
  fields: Record<string, string>;
  /** the columns of the leads sheet: enquiries only, so the newsletter leaves it out */
  row?: SheetRow;
}

/** "ok" once at least one destination has accepted it: one is enough for the team to have it. */
export async function deliver(m: Message): Promise<"ok" | "not_configured" | "send_failed"> {
  const key = process.env.WEB3FORMS_ACCESS_KEY;
  const row = sheetReady() ? m.row : undefined;
  const mail = mailReady();
  if (!mail && !key && !row) return "not_configured";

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
        replyTo: m.replyTo ? { name: m.fields.Name, address: m.replyTo } : undefined,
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
  const sent = (await Promise.all(jobs)).some(Boolean);
  if (!row) return sent ? "ok" : "send_failed";
  // The team already has it: add the row once the visitor has been answered, so a slow sheet never keeps them waiting.
  if (sent) {
    after(() => addRow(row));
    return "ok";
  }
  return (await addRow(row)) ? "ok" : "send_failed";
}

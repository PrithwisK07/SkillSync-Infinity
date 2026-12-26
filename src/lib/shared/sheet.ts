/* Adds one enquiry or brochure request to the "SkillSync All Leads" sheet. Optional: it works once these are set in the host's environment:
     LEADS_SHEET_URL     the web address of the Google Apps Script in docs/leads-sheet.gs
     LEADS_SHEET_TOKEN   the same secret as in that script's own settings */
import { randomUUID } from "node:crypto";
import { sheetSafe } from "@/lib/shared/form-guard";

export type SheetRow = Record<"form" | "name" | "phone" | "email" | "program" | "goal" | "message" | "page" | "campaign", string>;

export const sheetReady = () => Boolean(process.env.LEADS_SHEET_URL);

/** True once the script says the row is in. A failure is logged by its cause only, never with the visitor's details. */
export async function addRow(row: SheetRow): Promise<boolean> {
  const failed = (why: unknown) => {
    console.error("[sheet] not added:", why);
    return false;
  };
  const received = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Kolkata" }); // 2026-12-26 17:25:09
  const leadId = `WEB-${received.slice(0, 10).replace(/-/g, "")}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const safe = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, sheetSafe(v)]));
  try {
    const r = await fetch(process.env.LEADS_SHEET_URL!, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: process.env.LEADS_SHEET_TOKEN || "", received, leadId, ...safe }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });
    // Google answers 200 even when the script refuses, so only its own "ok" counts.
    const answer = r.ok ? await r.json().catch(() => null) : null;
    return answer?.ok === true || failed(r.ok ? "refused by the script" : r.status);
  } catch (e) {
    return failed((e as Error)?.name);
  }
}

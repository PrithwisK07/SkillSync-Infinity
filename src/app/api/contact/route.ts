import { NextResponse } from "next/server";
import { clean, phoneDigits, validate, ENQUIRY_TYPES } from "@/lib/contact/schema";
import { fillTime, limiter, readBody, sameOrigin, sheetSafe } from "@/lib/shared/form-guard";

/* The contact form posts here. The browser never sees where leads go.
   Set these in the host's environment (Hostinger: Websites > Environment variables), then redeploy:
     WEB3FORMS_ACCESS_KEY  emails each enquiry to the inbox the key was made for (web3forms.com)
     LEADS_SHEET_URL       optional: the Google Apps Script web app that appends a row to the leads sheet
     LEADS_SHEET_TOKEN     optional: the token that script expects
   With neither of the first two set, the form says it could not send and offers WhatsApp and email instead. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/* Real enquiries stay far below these. A visitor who is refused is shown WhatsApp and email instead. */
const allow = limiter({ person: 5, network: 40, total: 60, day: 400 });
const BODY_MAX = 32 * 1024;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, code: "origin" }, 403);

  let raw: unknown;
  try {
    const body = await readBody(req, BODY_MAX);
    if (!body) return json({ ok: false, code: "too_big" }, 413);
    raw = JSON.parse(body.toString("utf8"));
  } catch {
    return json({ ok: false, code: "bad_json" }, 400);
  }
  const sent = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const p = clean(sent);

  // A bot filled the hidden field, or answered faster than our form ever sends: look successful, send nothing.
  const speed = fillTime(sent.took);
  if (p.trap || speed === "fast") return json({ ok: true });

  const errors = validate(p);
  if (Object.keys(errors).length) return json({ ok: false, code: "invalid", errors }, 422);

  if (speed === "missing") return json({ ok: false, code: "reload" }, 400);
  if (!allow(req, phoneDigits(p.phone), p.email)) return json({ ok: false, code: "slow_down" }, 429);

  const kind = ENQUIRY_TYPES.find(t => t.id === p.type)?.label || p.type;
  const lines: [string, string | undefined][] = [
    ["Enquiry", kind],
    ["Name", p.name],
    ["Phone", p.phone],
    ["Email", p.email],
    ["Programme", p.program],
    ["I am a", p.who],
    ["Best time to call", p.callTime],
    ["Company", p.company],
    ["Website", p.website],
    ["Services", p.services?.join(", ")],
    ["Budget", p.budget],
    ["Topic", p.topic],
    ["Message", p.message],
    ["Page", p.page],
    ["Campaign", p.campaign],
  ];
  const fields = Object.fromEntries(lines.filter(([, v]) => v));

  const key = process.env.WEB3FORMS_ACCESS_KEY;
  const sheet = process.env.LEADS_SHEET_URL;
  if (!key && !sheet) return json({ ok: false, code: "not_configured" }, 503);

  const jobs: Promise<boolean>[] = [];
  if (key) {
    jobs.push(
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: `${kind}: ${p.name} (SkillSync website)`,
          from_name: "SkillSync website",
          replyto: p.email || undefined,
          ...fields,
        }),
        signal: AbortSignal.timeout(10_000),
      })
        .then(async r => r.ok && (await r.json().catch(() => ({}))).success !== false)
        .catch(() => false),
    );
  }
  if (sheet) {
    jobs.push(
      fetch(sheet, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          token: process.env.LEADS_SHEET_TOKEN || "",
          form: `Contact: ${kind}`,
          name: sheetSafe(p.name),
          phone: sheetSafe(p.phone),
          email: sheetSafe(p.email),
          program: sheetSafe(p.program || p.services?.join(", ") || p.topic || ""),
          goal: p.who || p.budget || "",
          message: sheetSafe([p.message, p.company && `Company: ${p.company}`, p.website && `Site: ${p.website}`, p.callTime && `Call: ${p.callTime}`].filter(Boolean).join("\n")),
          page: sheetSafe(p.page || ""),
          campaign: sheetSafe(p.campaign || ""),
        }),
        redirect: "follow",
        signal: AbortSignal.timeout(10_000),
      })
        .then(r => r.ok)
        .catch(() => false),
    );
  }

  const results = await Promise.all(jobs);
  // One working destination is enough: the lead reached the team.
  return results.some(Boolean) ? json({ ok: true }) : json({ ok: false, code: "send_failed" }, 502);
}

import { NextResponse } from "next/server";
import { clean, phoneDigits, validate, ENQUIRY_TYPES } from "@/lib/contact/schema";
import { deliver } from "@/lib/shared/deliver";
import { fillTime, limiter, readBody, sameOrigin } from "@/lib/shared/form-guard";

/* The contact form posts here. The browser never sees where leads go.
   Set these in the host's environment (Hostinger: Websites > Environment variables), then redeploy:
     SMTP_USER, SMTP_PASS  email each enquiry from our own mailbox (all SMTP settings: lib/shared/mail.ts)
     LEADS_TO              optional: where those emails go. Default: the enquiry address in src/lib/site.ts
     WEB3FORMS_ACCESS_KEY  optional extra: also email through web3forms.com (from a server it needs their paid plan)
     LEADS_SHEET_URL       optional extra: the Google Apps Script web app that appends a row to the leads sheet (docs/leads-sheet.gs)
     LEADS_SHEET_TOKEN     optional: the token that script expects
   With none of these set, the form says it could not send and offers WhatsApp and email instead. */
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
    ["Came from", p.source],
  ];
  const fields = Object.fromEntries(lines.filter((l): l is [string, string] => Boolean(l[1])));

  const result = await deliver({
    subject: `${kind}: ${p.name} (SkillSync website)`,
    replyTo: p.email,
    fields,
    row: {
      form: p.campaign === "brochure-popup" ? "Brochure download" : p.campaign === "whatsapp-popup" ? "WhatsApp" : "Enquiry", // the names the sheet uses
      name: p.name,
      phone: p.phone,
      email: p.email,
      program: p.program || p.services?.join(", ") || p.topic || "",
      goal: p.who || p.budget || "",
      message: [p.type !== "course" && `About: ${kind}`, p.message, p.company && `Company: ${p.company}`, p.website && `Site: ${p.website}`, p.callTime && `Call: ${p.callTime}`].filter(Boolean).join("\n"),
      page: p.page || "",
      campaign: p.source || p.campaign || "",
    },
  });
  if (result === "ok") return json({ ok: true });
  return json({ ok: false, code: result }, result === "not_configured" ? 503 : 502);
}

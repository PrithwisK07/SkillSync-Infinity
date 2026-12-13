import { NextResponse } from "next/server";
import { clean, validate, ENQUIRY_TYPES } from "@/lib/contact/schema";
import { SITE_URL } from "@/lib/site";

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

/* A small in-memory limiter: 5 enquiries per visitor per 10 minutes. Resets on restart, which is fine for a spam brake. */
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < 10 * 60_000)) hits.delete(k);
  return recent.length > 5;
}

const sameOrigin = (req: Request) => {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const o = new URL(origin).host;
    return o === new URL(SITE_URL).host || o === req.headers.get("host");
  } catch {
    return false;
  }
};

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, code: "origin" }, 403);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ ok: false, code: "bad_json" }, 400);
  }
  const p = clean((raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>);

  // A bot filled the hidden field: look successful, send nothing.
  if (p.trap) return json({ ok: true });

  const errors = validate(p);
  if (Object.keys(errors).length) return json({ ok: false, code: "invalid", errors }, 422);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json({ ok: false, code: "slow_down" }, 429);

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
          name: p.name,
          phone: p.phone,
          email: p.email,
          program: p.program || p.services?.join(", ") || p.topic || "",
          goal: p.who || p.budget || "",
          message: [p.message, p.company && `Company: ${p.company}`, p.website && `Site: ${p.website}`, p.callTime && `Call: ${p.callTime}`].filter(Boolean).join("\n"),
          page: p.page,
          campaign: p.campaign,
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

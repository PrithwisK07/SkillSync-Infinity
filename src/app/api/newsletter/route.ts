import { NextResponse } from "next/server";
import { EMAIL, LINK } from "@/lib/contact/schema";
import { deliver } from "@/lib/shared/deliver";
import { fillTime, limiter, readBody, sameOrigin } from "@/lib/shared/form-guard";

/* The newsletter box in the footer posts here. A sign-up goes where enquiries go, marked "Newsletter".
   Signing up twice gives the same answer as the first time, so nobody can find out who is on the list. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const allow = limiter({ person: 3, network: 40, total: 60, day: 400 });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, code: "origin" }, 403);

  let sent: Record<string, unknown>;
  try {
    const body = await readBody(req, 8 * 1024);
    if (!body) return json({ ok: false, code: "too_big" }, 413);
    const raw: unknown = JSON.parse(body.toString("utf8"));
    sent = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  } catch {
    return json({ ok: false, code: "bad_json" }, 400);
  }
  const s = (k: string, n: number) => (typeof sent[k] === "string" ? (sent[k] as string).replace(/\s+/g, " ").trim().slice(0, n) : "");
  const name = s("firstName", 80);
  const email = s("email", 121);
  const page = s("page", 120);
  const campaign = s("campaign", 200);

  // A bot filled the hidden field, or answered faster than our form ever sends: look successful, save nothing.
  const speed = fillTime(sent.took);
  if (s("trap", 50) || speed === "fast") return json({ ok: true });

  const error = !name
    ? "Please add your first name."
    : LINK.test(name)
      ? "Please enter just your name, without a link."
      : !EMAIL.test(email) || email.length > 120
        ? "Check the email address."
        : sent.agree !== true
          ? "Please agree to the Privacy Policy so we can email you."
          : "";
  if (error) return json({ ok: false, code: "invalid", error }, 422);
  if (speed === "missing") return json({ ok: false, code: "reload" }, 400);
  if (!allow(req, "", email)) return json({ ok: false, code: "slow_down" }, 429);

  const date = `${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST`;
  const result = await deliver({
    subject: `Newsletter: ${email} (SkillSync website)`,
    replyTo: email,
    fields: { Enquiry: "Newsletter", Name: name, Email: email, Date: date, Page: page, ...(campaign && { Campaign: campaign }) },
    row: { form: "Newsletter", name, phone: "", email, program: "Newsletter", goal: "", message: `Newsletter sign-up, ${date}`, page, campaign },
  });
  if (result === "ok") return json({ ok: true });
  return json({ ok: false, code: result }, result === "not_configured" ? 503 : 502);
}

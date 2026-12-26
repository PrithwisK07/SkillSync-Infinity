import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  RESUME_MAX_BYTES,
  areaLabel,
  clean,
  phoneDigits,
  prettySize,
  resumeExt,
  resumeLooksReal,
  resumeProblem,
  validate,
  type ApplicationPayload,
} from "@/lib/careers/schema";
import { fillTime, limiter, readBody, sameOrigin, sheetSafe } from "@/lib/shared/form-guard";
import { CONTACT } from "@/lib/site";

/* The careers form posts here (multipart: the answers plus the resume file). The applicant's details and CV
   are emailed to the team from the server, so no key or password ever reaches the browser.

   Set these in the host's environment (Hostinger: Websites > Environment variables), then redeploy:
     SMTP_USER      the mailbox that sends the email, e.g. careers@yourdomain.com or enquiry@skillsyncinfinity.com
     SMTP_PASS      that mailbox's password
     SMTP_HOST      optional, default smtp.hostinger.com
     SMTP_PORT      optional, default 465 (SSL). Use 587 for STARTTLS.
     CAREERS_TO     optional, where applications go. Default: the careers address in src/lib/site.ts (hr@).
     LEADS_SHEET_URL / LEADS_SHEET_TOKEN   optional: also log each application (without the file) in the leads sheet
   Without SMTP_USER and SMTP_PASS the form says it could not send and offers an email link instead. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: Record<string, unknown>, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

/* Real applications stay far below these. An applicant who is refused is shown our email and WhatsApp instead. */
const allow = limiter({ person: 3, network: 20, total: 30, day: 200 });

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const safeName = (s: string) => s.replace(/[^\w.\- ]+/g, "_").replace(/\s+/g, " ").trim().slice(0, 80) || "resume";

/* The text fields come as plain form fields; tools arrive as a repeated field. */
function readFields(fd: FormData): Partial<ApplicationPayload> {
  const g = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" ? v : "";
  };
  return {
    area: g("area") as ApplicationPayload["area"],
    position: g("position"),
    name: g("name"),
    phone: g("phone"),
    email: g("email"),
    experience: g("experience"),
    link: g("link"),
    note: g("note"),
    consent: g("consent") === "true",
    subject: g("subject"),
    languages: g("languages"),
    tools: fd.getAll("tools").filter((x): x is string => typeof x === "string"),
    college: g("college"),
    gradYear: g("gradYear"),
    role: g("role"),
    trap: g("trap"),
    page: g("page"),
    campaign: g("campaign"),
  };
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ ok: false, code: "origin" }, 403);

  // Stop reading an oversized body (the file limit plus room for the other fields).
  let fd: FormData;
  try {
    const body = await readBody(req, RESUME_MAX_BYTES + 256 * 1024);
    if (!body) return json({ ok: false, code: "too_big", errors: { resume: `The file is over ${prettySize(RESUME_MAX_BYTES)}.` } }, 413);
    fd = await new Response(new Uint8Array(body), { headers: { "Content-Type": req.headers.get("content-type") || "" } }).formData();
  } catch {
    return json({ ok: false, code: "bad_form" }, 400);
  }
  const p = clean(readFields(fd));

  // A bot filled the hidden field, or answered faster than our form ever sends: look successful, send nothing.
  const speed = fillTime(fd.get("took"));
  if (p.trap || speed === "fast") return json({ ok: true });

  const errors: Record<string, string | undefined> = { ...validate(p) };

  const file = fd.get("resume");
  let bytes: Buffer | null = null;
  let ext = null as ReturnType<typeof resumeExt>;
  if (!(file instanceof File) || !file.name) errors.resume = "Please attach your resume.";
  else {
    const problem = resumeProblem(file);
    if (problem) errors.resume = problem;
    else {
      ext = resumeExt(file.name);
      bytes = Buffer.from(await file.arrayBuffer());
      if (!ext || !resumeLooksReal(ext, bytes)) errors.resume = "That file doesn’t look like a real PDF, DOC or DOCX. Please export it again and retry.";
    }
  }
  if (Object.values(errors).some(Boolean) || !bytes || !ext || !(file instanceof File)) return json({ ok: false, code: "invalid", errors }, 422);

  if (speed === "missing") return json({ ok: false, code: "reload" }, 400);
  if (!allow(req, phoneDigits(p.phone), p.email)) return json({ ok: false, code: "slow_down" }, 429);

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return json({ ok: false, code: "not_configured" }, 503);

  const area = areaLabel(p.area);
  const rows: [string, string | undefined][] = [
    ["Applying for", p.position ? `${p.position} (${area})` : area],
    ["Name", p.name],
    ["Phone", p.phone],
    ["Email", p.email],
    ["Experience", p.experience],
    ["Link", p.link],
    ["Would teach", p.subject],
    ["Languages", p.languages],
    ["Tools", p.tools.join(", ")],
    ["College", p.college],
    ["Graduation year", p.gradYear],
    ["Work in mind", p.role],
    ["Note", p.note],
    ["Page", p.page],
    ["Campaign", p.campaign],
  ];
  const shown = rows.filter((r): r is [string, string] => Boolean(r[1]));
  const text = [...shown.map(([k, v]) => `${k}: ${v}`), "", `Resume attached: ${safeName(file.name)} (${prettySize(file.size)})`].join("\n");
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#17161b">
<h2 style="margin:0 0 12px;font-size:18px">New application: ${esc(p.name)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${shown
    .map(([k, v]) => `<tr><td style="color:#5f5c69;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin-top:14px;color:#5f5c69">Resume attached: ${esc(safeName(file.name))} (${esc(prettySize(file.size))}). Reply to this email to reach the applicant.</p></div>`;

  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.hostinger.com",
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 25_000,
  });

  try {
    await transport.sendMail({
      from: { name: "SkillSync careers form", address: user },
      to: process.env.CAREERS_TO || CONTACT.careersEmail,
      replyTo: { name: p.name.replace(/["<>\r\n]/g, ""), address: p.email },
      subject: `Application: ${p.position || area}, ${p.name.replace(/[\r\n]/g, " ")}`,
      text,
      html,
      attachments: [{ filename: `${safeName(p.name)} - resume.${ext}`, content: bytes }],
    });
  } catch (err) {
    console.error("[careers] mail failed:", err instanceof Error ? err.message : err);
    return json({ ok: false, code: "send_failed" }, 502);
  }

  // Optional: keep a row in the leads sheet too. The email above is what counts, so a failure here is ignored.
  const sheet = process.env.LEADS_SHEET_URL;
  if (sheet) {
    await fetch(sheet, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        token: process.env.LEADS_SHEET_TOKEN || "",
        form: `Careers: ${area}`,
        name: sheetSafe(p.name),
        phone: sheetSafe(p.phone),
        email: sheetSafe(p.email),
        program: sheetSafe(p.position || area),
        goal: p.experience,
        message: sheetSafe([p.note, p.link && `Link: ${p.link}`, p.subject && `Teach: ${p.subject}`, p.college && `College: ${p.college} ${p.gradYear}`, p.role && `Role: ${p.role}`, p.tools.length && `Tools: ${p.tools.join(", ")}`, `Resume: ${safeName(file.name)} (emailed)`]
          .filter(Boolean)
          .join("\n")),
        page: sheetSafe(p.page),
        campaign: sheetSafe(p.campaign),
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    }).catch(() => undefined);
  }

  return json({ ok: true });
}

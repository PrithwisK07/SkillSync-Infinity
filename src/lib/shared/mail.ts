/* Sends the site's emails to the team from one mailbox. Every form uses it.
   Set these in the host's environment (Hostinger: Websites > Environment variables), then redeploy:
     SMTP_USER   the mailbox that sends the email
     SMTP_PASS   its password, or an app password if the mailbox uses two-step sign-in
     SMTP_HOST   the mail provider's server, default smtp.hostinger.com
     SMTP_PORT   optional, default 465 (SSL). Use 587 for STARTTLS. */
import nodemailer from "nodemailer";

export const mailReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/** One line, so nothing a visitor typed can start a new email header. */
const line = (s: string) => s.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
/** A single plain address: no lists, names or brackets. */
const PLAIN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+$/;

interface Mail {
  from: string;
  to: string;
  subject: string;
  /** the visitor: only ever the reply address, never the sender */
  replyTo?: { name: string; address: string };
  heading: string;
  rows: [string, string][];
  /** a closing line: plain for the text version, longer for the HTML one */
  foot?: { text: string; html: string };
  attachments?: { filename: string; content: Buffer }[];
}

/** True once the mail server has accepted the message. */
export async function sendMail(m: Mail): Promise<boolean> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return false;

  const text = [...m.rows.map(([k, v]) => `${k}: ${v}`), ...(m.foot ? ["", m.foot.text] : [])].join("\n");
  const html = `<div style="font:15px/1.6 Arial,sans-serif;color:#17161b">
<h2 style="margin:0 0 12px;font-size:18px">${esc(m.heading)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${m.rows
    .map(([k, v]) => `<tr><td style="color:#5f5c69;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>${m.foot ? `\n<p style="margin-top:14px;color:#5f5c69">${esc(m.foot.html)}</p>` : ""}</div>`;

  const port = Number(process.env.SMTP_PORT) || 465;
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 25_000,
    });
    await transport.sendMail({
      from: { name: m.from, address: user },
      to: m.to,
      replyTo: m.replyTo && PLAIN.test(m.replyTo.address) ? { name: line(m.replyTo.name).replace(/["<>]/g, ""), address: m.replyTo.address } : undefined,
      subject: line(m.subject),
      text,
      html,
      attachments: m.attachments,
    });
    return true;
  } catch (err) {
    // Codes only: the full message can quote people's addresses.
    const e = err as { code?: string; responseCode?: number; command?: string };
    console.error("[mail] not sent:", e.code || "unknown", e.responseCode || "", e.command || "");
    return false;
  }
}

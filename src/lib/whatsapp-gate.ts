/* The short form in front of every public WhatsApp button: name and number first, then the chat opens as usual.
   The details go to the team and the leads sheet through /api/contact, like the contact form. WhatsApp opens at the
   same moment, so it never waits for the saving and opens even when the saving fails.
   Loaded by instrumentation-client.ts on the first click, so it brings its own styles and costs the pages nothing. */
import { fillTime } from "@/lib/shared/fill-time";
import { visitSource } from "@/lib/first-source";
import { validate, type ContactPayload } from "@/lib/contact/schema";
import { WHATSAPP_GIVEN } from "@/lib/whatsapp";

const CSS = `
dialog.wag{--p:#5b34e6;--i:#17161b;width:min(440px,100% - 28px);max-height:calc(100dvh - 28px);overflow:auto;overscroll-behavior:contain;margin:auto;padding:0;border:0;border-radius:22px;background:#f6f4ef;color:var(--i);box-shadow:0 30px 80px rgba(23,22,27,.35);font:500 15px/1.5 "UM Sans","Outfit",system-ui,sans-serif;text-align:left;cursor:auto}
dialog.wag::backdrop{background:rgba(23,22,27,.55)}
.wag *{box-sizing:border-box}
.wag form{position:relative;margin:0;padding:clamp(24px,5vw,34px)}
.wag h2{margin:0 44px 8px 0;font:500 clamp(23px,5vw,28px)/1.12 "UM Sans","Outfit",system-ui,sans-serif;letter-spacing:-.03em;color:var(--i)}
.wag p{margin:0 0 18px;color:#625e6b}
.wag button{font-family:inherit;cursor:pointer}
.wag-x{position:absolute;top:14px;right:14px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--i);display:grid;place-items:center}
.wag-x svg{width:18px;height:18px}
.wag-l{display:block;margin-top:14px;font-weight:600;font-size:13px}
.wag-l input{display:block;width:100%;margin:6px 0 0;padding:13px 14px;border:1px solid #8b8595;border-radius:12px;background:#fff;color:var(--i);font:500 16px/1.3 "UM Sans","Outfit",system-ui,sans-serif}
.wag small{display:block;margin-top:5px;color:#b3261e;font:500 12.5px/1.4 "UM Sans","Outfit",system-ui,sans-serif}
.wag small:empty{display:none}
.wag-c{display:flex;gap:10px;align-items:flex-start;margin-top:18px;font-size:13.5px;line-height:1.45;color:#625e6b}
.wag-c input{flex:none;width:20px;height:20px;margin:0;accent-color:var(--p)}
.wag-c a{color:var(--i);text-decoration:underline;text-underline-offset:3px}
.wag-t{position:absolute!important;left:-9999px;width:1px;height:1px;opacity:0}
.wag-go{width:100%;margin-top:18px;padding:15px 22px;border:0;border-radius:99px;background:var(--p);color:#fff;font-weight:600;font-size:16px}
.wag-go:hover:not(:disabled){background:#dff562;color:var(--i)}
.wag-go:disabled{opacity:.7;cursor:progress}
.wag :is(input,button,a):focus-visible{outline:2px solid var(--p);outline-offset:2px}`;

const FIELDS = ["name", "phone", "consent"] as const;

/** Opens the chat in a new tab, or in this one where the browser blocks new tabs. */
export function openChat(url: string) {
  const tab = window.open(url, "_blank"); // "noopener" here would hide whether it was blocked
  if (tab) tab.opener = null;
  else (window.top ?? window).location.href = url;
}

/** `url` is the link that was clicked, with the message it would have started. */
export function askBeforeWhatsApp(url: string) {
  document.getElementById("wagDlg")?.remove();
  const opened = performance.now();
  const back = document.activeElement as HTMLElement | null;
  const text = new URL(url).searchParams.get("text") || "";
  const course = /(interested in the|waitlist for) (.+)$/.exec(text); // the messages written in lib/courses

  const dlg = document.createElement("dialog");
  dlg.id = "wagDlg";
  dlg.className = "wag";
  dlg.setAttribute("aria-labelledby", "wagT");
  dlg.setAttribute("data-lenis-prevent", ""); // smooth scrolling leaves this box alone
  dlg.innerHTML = `<style>${CSS}</style>
    <form novalidate>
      <h2 id="wagT">Chat with us on WhatsApp</h2>
      <p>Leave your name and number so our team can reach you about your question.</p>
      <label class="wag-l">Full name<input name="name" autocomplete="name" required maxlength="80" aria-describedby="wag-name"></label>
      <small id="wag-name" role="alert"></small>
      <label class="wag-l">Phone number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24" placeholder="+91" aria-describedby="wag-phone"></label>
      <small id="wag-phone" role="alert"></small>
      <input class="wag-t" name="ssi_ref" tabindex="-1" autocomplete="off" data-1p-ignore data-lpignore="true" data-bwignore aria-hidden="true">
      <label class="wag-c"><input type="checkbox" name="consent" required aria-describedby="wag-consent"><span>I agree to the <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and to being contacted about my enquiry.</span></label>
      <small id="wag-consent" role="alert"></small>
      <button class="wag-go" type="submit">Continue to WhatsApp</button>
      <button class="wag-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
    </form>`;
  document.body.append(dlg);

  const form = dlg.querySelector("form")!;
  const go = dlg.querySelector<HTMLButtonElement>(".wag-go")!;
  const input = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const say = (name: string, message = "") => {
    dlg.querySelector(`#wag-${name}`)!.textContent = message;
    input(name).setAttribute("aria-invalid", String(Boolean(message)));
  };

  dlg.addEventListener("close", () => {
    dlg.remove();
    back?.focus?.({ preventScroll: true });
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || (e.target as Element).closest(".wag-x")) dlg.close();
  });
  // Escape closes this box only, not the layer of the home page it may sit in.
  dlg.addEventListener("keydown", (e) => e.stopPropagation());
  form.addEventListener("input", (e) => {
    const { name } = e.target as HTMLInputElement;
    if ((FIELDS as readonly string[]).includes(name)) say(name);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload: Partial<ContactPayload> = {
      type: "course",
      name: input("name").value.trim(),
      phone: input("phone").value.trim(),
      consent: input("consent").checked,
      program: course ? course[2] + (course[1] === "waitlist for" ? " (waitlist)" : "") : "Not sure yet, help me choose",
      message: text,
      trap: input("ssi_ref").value,
      page: location.pathname + location.hash,
      campaign: "whatsapp-popup",
      source: visitSource(),
    };
    const errors = validate(payload);
    FIELDS.forEach((f) => say(f, errors[f]));
    const wrong = FIELDS.find((f) => errors[f]);
    if (wrong) return input(wrong).focus();

    go.disabled = true;
    go.textContent = "Opening WhatsApp";
    const took = await fillTime(opened);
    // keepalive: the request survives this page being left for WhatsApp
    fetch("/api/contact", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, took }) })
      .then((r) => r.ok && sessionStorage.setItem(WHATSAPP_GIVEN, "1"))
      .catch(() => undefined);
    openChat(url);
    dlg.close();
  });

  dlg.showModal();
  input("name").focus();
}

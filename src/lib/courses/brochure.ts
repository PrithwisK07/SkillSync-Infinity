/* The "Download brochure" popup: asks for name, number, email and who the person is, sends it to the team
   through the same /api/contact route as the contact form, then hands over the brochure (or says it is on its way). */
import { fillTime } from "@/lib/shared/fill-time";
import { visitSource } from "@/lib/first-source";
import { track } from "@/lib/track";
import { validate, WHO_OPTIONS, type ContactPayload } from "@/lib/contact/schema";

interface Opts {
  title: string;       // the course the brochure is for
  link: string;        // the brochure PDF, or "" while there is none
  whatsapp: string;    // fallback when sending fails
}

const esc = (s: string) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function openBrochure(o: Opts) {
  document.getElementById("broDlg")?.remove();
  const opened = performance.now();
  const prev = document.activeElement as HTMLElement | null;
  const dlg = document.createElement("dialog");
  dlg.id = "broDlg";
  dlg.className = "bro";
  dlg.setAttribute("aria-labelledby", "broT");
  dlg.innerHTML = `
    <form class="bro-f" novalidate>
      <button class="bro-x" type="button" aria-label="Close" data-x>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <p class="bro-k">Brochure</p>
      <h2 id="broT">Get the ${esc(o.title)} brochure</h2>
      <p class="bro-s">Tell us who you are and we will send it over. It takes about 20 seconds.</p>
      <div class="bro-g">
        <label class="bro-l">Full name<input name="name" autocomplete="name" required maxlength="80" aria-describedby="e-name"><small id="e-name" class="bro-e" role="alert"></small></label>
        <label class="bro-l">Phone number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="24" placeholder="+91" aria-describedby="e-phone"><small id="e-phone" class="bro-e" role="alert"></small></label>
        <label class="bro-l bro-w">Email<input name="email" type="email" autocomplete="email" required maxlength="120" aria-describedby="e-email"><small id="e-email" class="bro-e" role="alert"></small></label>
      </div>
      <fieldset class="bro-who" aria-describedby="e-who">
        <legend>I am a</legend>
        ${WHO_OPTIONS.map((w, i) => `<label class="bro-chip"><input type="radio" name="who" value="${esc(w)}"${i === 0 ? " required" : ""}><span>${esc(w)}</span></label>`).join("")}
        <small id="e-who" class="bro-e" role="alert"></small>
      </fieldset>
      <input class="bro-trap" name="ssi_ref" tabindex="-1" autocomplete="off" data-1p-ignore data-lpignore="true" data-bwignore aria-hidden="true">
      <label class="bro-c"><input type="checkbox" name="consent"><span>I agree to the <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a> and to being contacted about this course.</span></label>
      <small id="e-consent" class="bro-e" role="alert"></small>
      <p class="bro-err" role="alert" hidden></p>
      <button class="bro-go" type="submit"><span>Send me the brochure</span></button>
    </form>
    <div class="bro-done" hidden>
      <div class="bro-tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h2 tabindex="-1" data-ok>Thank you, we have your details</h2>
      <p class="bro-ok"></p>
      <div class="bro-acts"></div>
    </div>`;
  document.body.append(dlg);

  const form = dlg.querySelector<HTMLFormElement>(".bro-f")!;
  const done = dlg.querySelector<HTMLElement>(".bro-done")!;
  const errBox = dlg.querySelector<HTMLElement>(".bro-err")!;
  const go = dlg.querySelector<HTMLButtonElement>(".bro-go")!;
  const close = () => { dlg.close(); };
  dlg.addEventListener("close", () => { dlg.remove(); prev?.focus?.({ preventScroll: true }); });
  dlg.addEventListener("click", e => { if (e.target === dlg || (e.target as HTMLElement).closest("[data-x]")) close(); });

  const say = (id: string, msg: string) => {
    const el = dlg.querySelector<HTMLElement>("#e-" + id);
    if (el) el.textContent = msg;
  };
  const fields = ["name", "phone", "email", "who", "consent"];

  form.addEventListener("input", e => {
    const t = e.target as HTMLInputElement;
    if (t.name) say(t.name, "");
  });

  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    fields.forEach(f => say(f, ""));
    errBox.hidden = true;
    const d = new FormData(form);
    const val = (k: string) => String(d.get(k) ?? "").trim();
    const payload: Partial<ContactPayload> = {
      type: "course",
      name: val("name"),
      phone: val("phone"),
      email: val("email"),
      who: val("who"),
      program: o.title,
      message: `Brochure request: ${o.title}`,
      consent: d.get("consent") === "on",
      trap: val("ssi_ref"),
      page: location.pathname + location.hash,
      campaign: "brochure-popup",
      source: visitSource(),
    };
    const errs: Record<string, string> = { ...(validate(payload) as Record<string, string>) };
    if (!payload.email) errs.email = "Add the email we should send the brochure to.";
    if (!payload.who) errs.who = "Pick the one that fits you best.";
    delete errs.type; delete errs.program; delete errs.message;
    const bad = fields.filter(f => errs[f]);
    if (bad.length) {
      bad.forEach(f => say(f, errs[f]));
      const first = bad[0];
      dlg.querySelector<HTMLElement>(first === "consent" ? "[name=consent]" : `[name=${first}]`)?.focus();
      return;
    }
    go.disabled = true;
    go.classList.add("busy");
    go.querySelector("span")!.textContent = "Sending";
    try {
      const took = await fillTime(opened);
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, took }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) {
        if (j.errors) { Object.entries(j.errors as Record<string, string>).forEach(([k, v]) => say(k, v)); throw new Error("fix"); }
        throw new Error(j.code || "failed");
      }
      if (!payload.trap) track("generate_lead", { form: "brochure" }); // the server answers "ok" to a bot too
      form.hidden = true;
      done.hidden = false;
      const note = done.querySelector<HTMLElement>(".bro-ok")!;
      const acts = done.querySelector<HTMLElement>(".bro-acts")!;
      if (o.link) {
        note.textContent = "Your brochure is ready. We will also follow up on WhatsApp in case you have questions.";
        acts.innerHTML = `<a class="pill purple wide" href="${esc(o.link)}" target="_blank" rel="noopener">Open the brochure</a>`;
        window.open(o.link, "_blank", "noopener");
      } else {
        note.textContent = "We will send the brochure to your email, and on WhatsApp if you like, within one working day.";
      }
      acts.insertAdjacentHTML("beforeend", `<button class="pill outline wide" type="button" data-x>Close</button>`);
      done.querySelector<HTMLElement>("[data-ok]")!.focus();
    } catch (e) {
      go.disabled = false;
      go.classList.remove("busy");
      go.querySelector("span")!.textContent = "Send me the brochure";
      if ((e as Error).message === "fix") return;
      const text = encodeURIComponent(`Hi SkillSync Infinity, please send me the brochure for the ${o.title}`);
      errBox.innerHTML = `We could not send that just now. Try again, or <a data-wa-direct href="https://wa.me/${esc(o.whatsapp)}?text=${text}" target="_blank" rel="noopener">ask for the brochure on WhatsApp</a>.`;
      errBox.hidden = false;
    }
  });

  dlg.showModal();
  dlg.querySelector<HTMLElement>("[name=name]")?.focus();
}

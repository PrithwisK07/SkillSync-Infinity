/* The browser half of the newsletter box. Both footers (home, and every other page) use it. */
import { fillTime } from "@/lib/shared/fill-time";
import { track } from "@/lib/track";

const FAILED = "We couldn\u2019t save that just now. Try again, or email enquiry@skillsyncinfinity.com and we\u2019ll add you.";

/** Sends the box and shows each step through `say`. `opened` is performance.now() from when the page was ready. */
export async function subscribe(form: HTMLFormElement, opened: number, say: (msg: string) => void) {
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  if (button.disabled) return;
  const d = new FormData(form);
  const q = new URLSearchParams(location.search);
  button.disabled = true;
  say("Signing you up\u2026");
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        firstName: d.get("firstName"),
        email: d.get("email"),
        agree: d.get("agree") === "on",
        trap: d.get("ssi_ref"),
        page: location.pathname,
        campaign: ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / "),
        took: await fillTime(opened),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      if (!d.get("ssi_ref")) track("sign_up", { form: "newsletter" }); // the server answers "ok" to a bot too
      form.reset();
      say("Thank you. You\u2019re signed up for the SkillSync Infinity newsletter.");
    } else if (res.status === 422 && data.error) say(data.error);
    else if (res.status === 429) say("That was a few tries in a short time. Please wait a few minutes and try again.");
    else say(FAILED);
  } catch {
    say(FAILED);
  } finally {
    button.disabled = false;
  }
}

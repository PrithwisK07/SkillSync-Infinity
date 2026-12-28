/* Runs on every page before it becomes interactive (a Next.js file convention). Notes how the visitor first found the site,
   counts clicks on WhatsApp and phone links, and asks for a name and number before a WhatsApp chat opens. */
import { rememberFirstSource } from "@/lib/first-source";
import { track } from "@/lib/track";
import { CHAT, WHATSAPP_GIVEN } from "@/lib/whatsapp";

rememberFirstSource();

/* Where on the page a link sits; the first match wins. */
const PLACES: [selector: string, place: string][] = [
  ["dialog.bro", "brochure_form"],
  [".dock", "mobile_bar"],
  [".buy", "course_price_card"],
  ["footer", "footer"],
  ["header", "header"],
  [".form", "form"],
];

const WHATSAPP = /^(whatsapp:|https?:\/\/(wa\.me|([\w-]+\.)?whatsapp\.com)(\/|$))/i;

const alreadyGiven = () => {
  try {
    return sessionStorage.getItem(WHATSAPP_GIVEN) === "1";
  } catch {
    return false;
  }
};

/* It listens on window in the capture phase and is added first, so no page script can stop a click before it is counted.
   isTrusted: pages inside the home page's iframes open links by repeating the click on the parent page; only the
   visitor's own click counts. */
window.addEventListener(
  "click",
  (e) => {
    const a = e.isTrusted && e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!a) return;
    const event = a.protocol === "tel:" ? "phone_click" : WHATSAPP.test(a.href) ? "whatsapp_click" : null;
    if (event) track(event, { place: PLACES.find(([selector]) => a.closest(selector))?.[1] ?? "page" });
    if (event === "whatsapp_click" && a.href.startsWith(CHAT) && !a.hasAttribute("data-wa-direct") && !alreadyGiven()) {
      e.preventDefault();
      e.stopImmediatePropagation(); // the pages in iframes would open the link themselves
      const url = a.href;
      import("@/lib/whatsapp-gate").then((gate) => gate.askBeforeWhatsApp(url)).catch(() => (window.top ?? window).location.assign(url));
    }
  },
  true,
);

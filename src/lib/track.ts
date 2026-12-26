type Event = "generate_lead" | "job_application" | "sign_up" | "whatsapp_click" | "phone_click";

/** The course on screen: /course/<slug>, or a course opened inside /courses (which keeps its slug after the #). */
function courseOnScreen() {
  const own = /^\/course\/([\w-]+)/.exec(location.pathname)?.[1];
  return own ?? (location.pathname === "/courses" && document.querySelector(".v-ref") ? location.hash.slice(1) : "");
}

/** Sends a Google Analytics event with the page's path and, on a course, its slug. Pages inside the home page's
    iframes report through the parent page. Never pass anything a visitor typed, or the text of a WhatsApp link. */
export function track(event: Event, params: Record<string, string> = {}) {
  try {
    const w = (window.top ?? window) as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    const course = courseOnScreen();
    w.gtag?.("event", event, { ...params, page: location.pathname, ...(course && { course }) });
    if (event === "generate_lead") w.fbq?.("track", "Lead");
  } catch {
    /* analytics must never break a form or a link */
  }
}

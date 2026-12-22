/** Sends a Google Analytics event. Forms inside the home page's iframes report through the parent page. */
export function track(event: "generate_lead" | "job_application", params: Record<string, string> = {}) {
  try {
    const w = (window.top ?? window) as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
    w.gtag?.("event", event, params);
    if (event === "generate_lead") w.fbq?.("track", "Lead");
  } catch {
    /* analytics must never break a form */
  }
}

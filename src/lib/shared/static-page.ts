/* Start-up shared by the pages whose content is drawn on the server (/course/<slug>, /blog/<slug>, /skill-sprints,
   /pay-after-placement). It imports no course or article data, so those pages stay light. */
import { trackGlobalListeners } from "@/lib/dispose";
import { initMotion } from "@/lib/shared/motion";

export function startPage(courses: boolean, wire: (view: HTMLElement) => void): () => void {
  const view = document.getElementById("view")!;
  const stops = [trackGlobalListeners(() => wire(view)), initMotion({ courses })];
  const home = document.getElementById("home");
  if (home) home.onclick = () => location.assign("/");
  // the footer is hidden until now, as on the other pages
  document.documentElement.classList.add("ready");
  return () => {
    document.documentElement.classList.remove("ready");
    stops.forEach((stop) => stop());
  };
}

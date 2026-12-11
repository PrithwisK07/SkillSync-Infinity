// @ts-nocheck
/* Smooth scrolling (Lenis). Sets window.smoother, which the other engines use to jump. */
import Lenis from "lenis";
import { trackGlobalListeners } from "@/lib/dispose";

export function initSmoothScroll(): () => void {
  return trackGlobalListeners(() => {

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;
  const lenis = window.smoother = new Lenis({ autoRaf: true, lerp: .1 });
  const sync = () => root.matches('.locked,.held') ? lenis.stop() : lenis.start();     // held for the intro, menu and course panel
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] });
  sync();
  });
}

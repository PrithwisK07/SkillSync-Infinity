/* Cross-page navigation.
   The home page opens About / Courses / Blog inside overlay "layers" (iframes of the real routes).
   A page that is shown inside a layer asks its parent to swap layers with a postMessage; a page that
   was opened on its own simply navigates. */
export type PageName = "home" | "about" | "courses" | "blog" | "contact" | "careers" | "privacy" | "terms" | "course" | "article";
export type LayerTarget = "about" | "courses" | "blog";

export const NAV_MESSAGE = "nav:go";

export function go(to: LayerTarget, hash: string, page: PageName) {
  if (to === page) {
    if (page === "about") {
      const lenis = (window as unknown as { lenis?: { scrollTo?: (y: number) => void } }).lenis;
      if (lenis && lenis.scrollTo) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      location.hash = hash || "library";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } else if (window.parent !== window) {
    window.parent.postMessage({ type: NAV_MESSAGE, to, hash }, "*");
  } else {
    location.href = `/${to}${hash ? `#${hash}` : ""}`;
  }
}

export function linkOf(el: Element | null): { to: LayerTarget; hash: string } | null {
  const a = el?.closest<HTMLElement>("[data-courses],[data-blog],[data-about]");
  if (!a) return null;
  const to: LayerTarget = a.hasAttribute("data-courses") ? "courses" : a.hasAttribute("data-blog") ? "blog" : "about";
  return { to, hash: a.dataset[to] || "" };
}

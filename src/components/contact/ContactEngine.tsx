"use client";

import { useEffect } from "react";

/* Page behaviour, matching the About page:
   - the headline is typed out letter by letter with a blinking caret
   - pieces fade up as they scroll into view
   - the form section stays pinned while the questions band slides up over it, and the footer slides over that
   - the nav changes ink depending on what is underneath it */
export default function ContactEngine() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) root.classList.add("calm");
    const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));

    /* ── headline: typed out, the dot pops in last ── */
    const lines = [...document.querySelectorAll<HTMLElement>(".hero h1 .t")];
    const dot = document.querySelector<HTMLElement>(".hero h1 .dot");
    const caret = Object.assign(document.createElement("i"), { className: "caret" });
    caret.setAttribute("aria-hidden", "true");
    let alive = true;
    (async () => {
      const all = lines.flatMap(l => [...l.querySelectorAll<HTMLElement>(".c")]);
      if (calm) {
        all.forEach(c => c.classList.add("on"));
        dot?.classList.add("on");
        return;
      }
      lines[0]?.prepend(caret);
      await wait(350);
      for (const [n, line] of lines.entries()) {
        for (const c of line.querySelectorAll<HTMLElement>(".c")) {
          if (!alive) return;
          c.classList.add("on");
          c.parentNode?.insertBefore(caret, c.nextSibling);
          await wait(n ? 52 : 85);
        }
      }
      if (alive) dot?.classList.add("on");
    })();

    /* ── reveal as each piece scrolls into view ── */
    const items = [...document.querySelectorAll<HTMLElement>(".rv")];
    let io: IntersectionObserver | null = null;
    if (calm || !("IntersectionObserver" in window)) items.forEach(el => el.classList.add("in"));
    else {
      io = new IntersectionObserver(
        entries =>
          entries.forEach(e => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      items.forEach(el => io!.observe(el));
    }

    /* ── pinned sections ──
       A section taller than the screen cannot simply stick to the top, its lower half would be unreachable.
       So it sticks when its bottom edge reaches the bottom of the screen (a negative offset), and shorter ones stick at 0. */
    const pins = [...document.querySelectorAll<HTMLElement>(".pin")];
    const setTops = () =>
      pins.forEach(el => {
        el.style.setProperty("--top", Math.min(0, innerHeight - el.offsetHeight) + "px");
        el.classList.add("on");
      });
    const ro = "ResizeObserver" in window ? new ResizeObserver(setTops) : null;
    pins.forEach(el => ro?.observe(el));
    addEventListener("resize", setTops);
    setTops();

    /* ── what is covered, and the nav ink ── */
    const nav = document.getElementById("nav");
    const touch = document.querySelector<HTMLElement>(".touch.pin");
    const faq = document.querySelector<HTMLElement>(".faq");
    const foot = document.querySelector<HTMLElement>("main footer.ft");
    let raf = 0;
    const onScroll = () => {
      raf = 0;
      /* once a later section covers a pinned one it stays behind it; hide it from keyboards and screen readers,
         and (for the form) from the rounded corners of the section above it */
      if (touch && faq) {
        const covered = faq.getBoundingClientRect().top <= 0;
        touch.inert = covered;
        touch.style.visibility = covered ? "hidden" : "";
      }
      if (faq) faq.classList.toggle("stuck", faq.getBoundingClientRect().top <= 0); // square corners once it fills the screen
      if (faq && foot) faq.inert = foot.getBoundingClientRect().top <= 0;
      if (nav) {
        const hit = document.elementsFromPoint(innerWidth / 2, nav.offsetHeight / 2).find(e => !e.closest(".nav"));
        nav.classList.toggle("light", !!hit?.closest(".dark"));
      }
    };
    const tick = () => { if (!raf) raf = requestAnimationFrame(onScroll); };
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    onScroll();

    return () => {
      alive = false;
      caret.remove();
      io?.disconnect();
      ro?.disconnect();
      removeEventListener("resize", setTops);
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

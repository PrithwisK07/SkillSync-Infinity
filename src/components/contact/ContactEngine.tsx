"use client";

import { useEffect } from "react";

/* Page behaviour: reveal-on-scroll (as on the About page), nav ink over the dark band, and landing on #enquire. */
export default function ContactEngine() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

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

    /* white text on the nav while the dark questions band is underneath it */
    const nav = document.getElementById("nav");
    const dark = [...document.querySelectorAll<HTMLElement>(".dark")];
    let raf = 0;
    const ink = () => {
      raf = 0;
      if (!nav) return;
      const y = nav.offsetHeight / 2;
      nav.classList.toggle("light", dark.some(d => { const r = d.getBoundingClientRect(); return r.top <= y && r.bottom >= y; }));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(ink); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    ink();

    return () => {
      io?.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}

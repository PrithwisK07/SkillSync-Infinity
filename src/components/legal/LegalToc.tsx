"use client";

import { useEffect, useRef } from "react";

/* The contents list. The link of the section being read is marked, so you always know where you are. */
export default function LegalToc({ items }: { items: { id: string; title: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box || !("IntersectionObserver" in window)) return;
    const links = new Map(items.map(i => [i.id, box.querySelector<HTMLElement>(`a[href="#${i.id}"]`)]));
    const seen = new Set<string>();
    const mark = () => {
      const first = items.find(i => seen.has(i.id));
      links.forEach((a, id) => {
        if (!a) return;
        const on = !!first && id === first.id;
        a.classList.toggle("on", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const io = new IntersectionObserver(
      es => {
        es.forEach(e => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
        mark();
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    items.forEach(i => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="lg-toc" aria-label="On this page" ref={ref}>
      <h2>On this page</h2>
      <ol>
        {items.map(s => (
          <li key={s.id}>
            <a href={`#${s.id}`}>{s.title}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

"use client";

import { AREAS, type AreaId } from "@/lib/careers/schema";
import { AREA_NOTES, OPENINGS } from "@/data/careers";

const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* tells the application form which role was chosen, without any shared state */
const choose = (area: AreaId, position = "") => dispatchEvent(new CustomEvent("careers:area", { detail: { area, position } }));

/* Open roles (only when data/careers.ts lists some), then the areas we hire in. Every card jumps to the form with the role chosen. */
export default function CareersAreas() {
  return (
    <>
      {OPENINGS.length > 0 && (
        <section className="openings" aria-labelledby="openTitle">
          <h2 id="openTitle" className="rv">
            Open <span>roles</span>
          </h2>
          <ul>
            {OPENINGS.map((o, i) => (
              <li key={o.id} className="rv" style={{ "--d": `${i * 0.06}s` } as React.CSSProperties}>
                <a href="#apply" className="opening" onClick={() => choose(o.area, o.title)}>
                  <span className="otype">
                    {o.type} · {o.place}
                  </span>
                  <b>{o.title}</b>
                  <span className="osum">{o.summary}</span>
                  <i className="circ" aria-hidden="true">
                    {ARROW}
                  </i>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="areas" aria-labelledby="areasTitle">
        <h2 id="areasTitle" className="rv">
          Where you <span>could fit</span>
        </h2>
        <ul>
          {AREAS.map((a, i) => (
            <li key={a.id} className="rv" style={{ "--d": `${(i % 4) * 0.06}s` } as React.CSSProperties}>
              <a href="#apply" className="area" onClick={() => choose(a.id)} aria-label={`Apply for ${a.label}`}>
                <span className="anum" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <b>{a.label}</b>
                <span className="asum">{AREA_NOTES[a.id]}</span>
                <i className="circ" aria-hidden="true">
                  {ARROW}
                </i>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

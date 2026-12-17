import { OFFICE } from "@/data/contact";

const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Office card and a live map preview. The map is a lazy frame that cannot be scrolled by accident:
   a link laid over it opens the full map instead, so wheel and touch scrolling never get stuck inside it. */
export default function ContactMap() {
  return (
    <section className="visit rv" aria-labelledby="visitTitle">
      <div className="visit-card">
        <small>Visit us</small>
        <h2 id="visitTitle">Our Bengaluru corporate office</h2>
        <address>
          {OFFICE.lines.map(l => (
            <span key={l}>{l}</span>
          ))}
        </address>
        <div className="acts">
          <a className="pill-link lime" href={OFFICE.directions} target="_blank" rel="noopener">
            Get directions
          </a>
          <a className="pill-link line" href={OFFICE.map} target="_blank" rel="noopener">
            Open in Maps
          </a>
        </div>
      </div>
      <div className="mapbox">
        <iframe
          title="Map showing the SkillSync Infinity corporate office in Rajajinagar, Bengaluru"
          src={OFFICE.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
        />
        <a className="map-hit" href={OFFICE.map} target="_blank" rel="noopener" aria-label="Open the office location in Google Maps">
          <span className="map-cta">
            Open in Google Maps
            <i aria-hidden="true">{ARROW}</i>
          </span>
        </a>
      </div>
    </section>
  );
}

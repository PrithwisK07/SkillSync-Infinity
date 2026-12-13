import { HOURS, OFFICE } from "@/data/contact";
import { CONTACT } from "@/lib/site";

export default function ContactAside() {
  return (
    <aside className="aside" aria-label="Other ways to reach us">
      <div className="card lime rv">
        <small>Reply time</small>
        <b>About 2 hours</b>
        <p>For WhatsApp and calls in business hours. Form and email enquiries get a reply within one working day.</p>
      </div>
      <div className="card rv" style={{ "--d": ".06s" } as React.CSSProperties}>
        <small>Talk to admissions</small>
        <ul className="lines">
          <li>
            <a href="https://wa.me/919867394303" target="_blank" rel="noopener">
              WhatsApp {CONTACT.phone}
            </a>
          </li>
          <li>
            <a href={`tel:${CONTACT.telephone}`}>Call {CONTACT.phone}</a>
          </li>
          <li>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
        </ul>
      </div>
      <div className="card rv" style={{ "--d": ".1s" } as React.CSSProperties}>
        <small>Business hours (IST)</small>
        <dl className="hours">
          {HOURS.map(([d, t]) => (
            <div key={d}>
              <dt>{d}</dt>
              <dd>{t}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="card ink rv" style={{ "--d": ".14s" } as React.CSSProperties}>
        <small>Visit us</small>
        <address>
          {OFFICE.lines.map(l => (
            <span key={l}>{l}</span>
          ))}
        </address>
        <a className="more" href={OFFICE.map} target="_blank" rel="noopener">
          Open in Maps
        </a>
      </div>
    </aside>
  );
}

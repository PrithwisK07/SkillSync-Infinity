import { CONTACT } from "@/lib/site";

const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Each letter is its own span so the page script can type the headline out, as on the About page.
   The letters are in the HTML (hidden until typed) so the heading is real text for search engines and
   for visitors without JavaScript, who see it at once through the noscript rule below. */
function Typed({ text }: { text: string }) {
  return (
    <span className="t">
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="w">
            {[...word.toUpperCase()].map((ch, j) => (
              <span key={j} className="c">
                {ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export default function ContactHero() {
  return (
    <section className="hero" aria-labelledby="contactTitle">
      <noscript>
        <style>{".c{opacity:1!important}.dot{scale:1!important}"}</style>
      </noscript>
      <div className="hero-top">
        <p className="eyebrow rv">Contact and admissions</p>
        <h1 id="contactTitle" aria-label="Let’s talk about your next move.">
          <span className="ln" aria-hidden="true">
            <Typed text="Let’s talk about" />
          </span>{" "}
          <span className="ln" aria-hidden="true">
            <Typed text="your next move" />
            <i className="dot" />
          </span>
        </h1>
      </div>
      <div className="rule" />
      <div className="info">
        <div className="lab rv">
          <span className="tag">Reach us directly</span>
        </div>
        <div className="txt rv" style={{ "--d": ".08s" } as React.CSSProperties}>
          <p>
            Questions about a programme, fees or batch dates? Want help with marketing for your business? Tell us a little below and
            a real person from our Bengaluru team will reply.
          </p>
        </div>
        <ul className="quick rv" style={{ "--d": ".14s" } as React.CSSProperties}>
          <li>
            <a className="pair" href="https://wa.me/919867394303" target="_blank" rel="noopener">
              <span className="pill">WhatsApp</span>
              <span className="circ">{ARROW}</span>
            </a>
          </li>
          <li>
            <a className="pair" href={`tel:${CONTACT.telephone}`}>
              <span className="pill">Call {CONTACT.phone}</span>
              <span className="circ">{ARROW}</span>
            </a>
          </li>
          <li>
            <a className="pair" href={`mailto:${CONTACT.email}`}>
              <span className="pill">Email</span>
              <span className="circ">{ARROW}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

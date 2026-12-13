import { CONTACT } from "@/lib/site";
import Typed from "@/components/shared/Typed";
import SpinBadge from "@/components/shared/SpinBadge";

const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* The line the hero draws, in a 400 x 600 box. The three nodes and the badge sit on it; the pills in the
   HTML below are placed with the same numbers, as percentages of the box. */
const LINE = "M70 556C70 486 170 496 170 426S252 370 252 300 306 220 306 150";

export default function ContactHero() {
  return (
    <section className="hero h-contact" aria-labelledby="contactTitle">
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
      <div className="pathart">
        <svg viewBox="0 0 400 600" aria-hidden="true" focusable="false">
          <path className="pground" d={LINE} />
          <path className="pline" d={LINE} pathLength={1} />
          <circle className="pn pn1" cx="70" cy="556" r="13" />
          <circle className="pn pn2" cx="170" cy="426" r="13" />
          <circle className="pn pn3" cx="252" cy="300" r="13" />
          <circle className="pdot" r="6">
            <animateMotion dur="4.5s" begin="3.6s" repeatCount="indefinite" path={LINE} />
          </circle>
        </svg>
        <span className="pl pl1" aria-hidden="true">Ask</span>
        <span className="pl pl2" aria-hidden="true">Plan</span>
        <span className="pl pl3" aria-hidden="true">Start</span>
        <SpinBadge id="talkRing" text="SAY HELLO • WE REPLY FAST • " href="#enquire" label="Go to the enquiry form" className="pend" />
      </div>
    </section>
  );
}

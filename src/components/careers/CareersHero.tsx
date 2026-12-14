import { CONTACT } from "@/lib/site";
import Typed from "@/components/shared/Typed";
import SpinBadge from "@/components/shared/SpinBadge";
import { HERO_PHOTOS } from "@/data/careers";

const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CareersHero() {
  return (
    <section className="hero h-careers" aria-labelledby="careersTitle">
      <noscript>
        <style>{".c{opacity:1!important}.dot{scale:1!important}"}</style>
      </noscript>
      <div className="hero-top">
        <p className="eyebrow rv">Careers at SkillSync Infinity</p>
        <h1 id="careersTitle" aria-label="Build careers. Start with yours.">
          <span className="ln" aria-hidden="true">
            <Typed text="Build careers." />
          </span>{" "}
          <span className="ln" aria-hidden="true">
            <Typed text="Start with yours" />
            <i className="dot" />
          </span>
        </h1>
      </div>
      <div className="photos" aria-hidden="true">
        {HERO_PHOTOS.map((p, i) => (
          <div key={p.src} className={`ph ph${i + 1}`}>
            <img src={p.src} alt="" width={p.width} height={p.height} decoding="async" />
          </div>
        ))}
      </div>
      <div className="rule" />
      <div className="info">
        <div className="lab rv">
          <span className="tag">Join the team</span>
          <SpinBadge id="hireRing" text="WE ARE HIRING • APPLY • " href="#apply" label="Apply now" />
        </div>
        <div className="txt rv" style={{ "--d": ".08s" } as React.CSSProperties}>
          <p>
            We teach practical skills and run a digital marketing agency from Bengaluru. If you like turning knowledge into
            careers, tell us how you would help. Fresh graduates and experienced practitioners are both welcome.
          </p>
        </div>
        <ul className="quick rv" style={{ "--d": ".14s" } as React.CSSProperties}>
          <li>
            <a className="pair" href="#apply">
              <span className="pill">Apply now</span>
              <span className="circ">{ARROW}</span>
            </a>
          </li>
          <li>
            <a className="pair" href={`mailto:${CONTACT.careersEmail}?subject=${encodeURIComponent("Application")}`}>
              <span className="pill">Email your CV</span>
              <span className="circ">{ARROW}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

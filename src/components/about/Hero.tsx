import type { CSSProperties } from "react";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-top">
        <h1 aria-label="We are SkillSync Infinity">
          <span className="ln" aria-hidden="true">
            <span className="t" data-t="We are" />
          </span>{" "}
          <span className="ln" aria-hidden="true">
            <span className="tile">
              <img src="/about-images/workshop.webp" alt="" width="620" height="465" decoding="async" />
            </span>
            <span className="t" data-t="SkillSync Infinity" />
          </span>
        </h1>
      </div>
      <div>
        <hr className="rule" />
        <div className="info">
          <p className="lab rv">About us:</p>
          <div className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
            <p>
              SkillSync Infinity is an AI-first career education company from Bengaluru. We teach the practical skills
              companies hire for, and we teach them by doing.
            </p>
            <p>
              The strongest careers aren’t just studied, they’re built. That’s why every programme is live, taught by
              practitioners and proven through real projects.
            </p>
          </div>
          <div className="act rv" style={{ "--d": ".16s" } as CSSProperties}>
            <a className="pair" href="/courses" data-go="courses">
              <span className="pill">Our programmes</span>
              <span className="circ">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.5 9.5l7-7M3.5 2.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

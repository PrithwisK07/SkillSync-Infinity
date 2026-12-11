import type { CSSProperties } from "react";

export default function Purpose() {
  return (
    <section className="purpose" aria-label="Mission, vision and values">
      <div className="row big">
        <p className="lab rv">Our mission:</p>
        <p className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
          Bridge the gap between ambition and technical reality, turning students and founders into confident,
          AI-augmented professionals through practical education.
        </p>
      </div>
      <div className="row big">
        <p className="lab rv">Our vision:</p>
        <p className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
          To be the launchpad for modern professionals and founders, where learning is measured by real-world execution,
          tool mastery and growth.
        </p>
      </div>
      <div className="row big">
        <p className="lab rv">Our values:</p>
        <p className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
          Execution over theory. Honesty over hype. Technology that empowers people. And relentless, lifelong growth for
          our whole community.
        </p>
      </div>
    </section>
  );
}

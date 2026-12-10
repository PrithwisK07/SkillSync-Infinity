import type { CSSProperties } from "react";

export default function TeamIntro() {
  return (
    <>
      <div className="stmt" style={{ paddingTop: "0" }}>
        <h2 className="rv">The people behind SkillSync Infinity.</h2>
      </div>
      <hr className="rule" />
      <div className="row">
        <p className="lab rv">Our team:</p>
        <div className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
          <p>
            A founder-led team across operations, marketing, people and sales, working to bridge the gap between
            ambition and technical reality.
          </p>
        </div>
      </div>
    </>
  );
}

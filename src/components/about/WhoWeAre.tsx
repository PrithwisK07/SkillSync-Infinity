import type { CSSProperties } from "react";

export default function WhoWeAre() {
  return (
    <>
      <section className="stmt">
        <h2 className="rv">We turn ambition into practical, AI-ready careers.</h2>
      </section>
      <hr className="rule" />
      <div className="row">
        <p className="lab rv">We are SkillSync:</p>
        <div className="txt rv" style={{ "--d": ".08s" } as CSSProperties}>
          <p>
            SkillSync Infinity began in corporate training, sales and business operations. Our founder spent years
            building teams in fast-moving startups and corporates, and kept seeing the same pattern.
          </p>
          <p>
            Talented people were being passed over because they lacked hands-on, current skills, while companies
            struggled to find growth operators who could actually run the campaign, build the automation and read the
            data. So we built the learning experience the market needs: a curriculum reverse-engineered from what hiring
            managers and founders demand, taught live by practitioners, and proven through real projects.
          </p>
        </div>
      </div>
    </>
  );
}

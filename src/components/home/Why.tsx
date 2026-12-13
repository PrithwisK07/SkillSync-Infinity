import { PARTNERS } from "@/data/partners";
export default function Why() {
  return (
    <section className="why">
      <div className="stamp">
        <svg viewBox="0 0 32 24" aria-hidden="true">
          <path
            d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        SKILLSYNC INFINITY
        <br />
        {"LEARN >>> BUILD >>> GROW"}
        <br />
        EDTECH + AGENCY · INDIA
      </div>
      <div className="hand">
        Why SkillSync Infinity?
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M4 2C4 22 16 34 36 35M29 30l8 5-9 3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </div>
      <h3>Pick up skills that matter and grow alongside people who care about doing digital work well.</h3>
      <div className="rows">
        <div className="row2">
          <h4>Learn by doing</h4>
          <p>Practise on real briefs, so what you learn turns into work you can show an employer or a client.</p>
        </div>
        <div className="row2">
          <h4>Put your brand to work</h4>
          <p>Our agency side plans and runs search, social and ads, with results you can follow and question.</p>
        </div>
        <div className="row2">
          <h4>Keep moving forward</h4>
          <p>Digital skills change quickly. Lessons and playbooks get revisited, so your toolkit keeps up.</p>
        </div>
      </div>
      <div className="partners">
        <header>
          <b>Our</b>
          <b>Partners</b>
        </header>
        <div className="logos" role="list" aria-label="Tools and platforms we teach and work with">
          <div className="logos-track">
            {[0, 1].map((copy) => (
              <div className="logos-set" key={copy} aria-hidden={copy ? "true" : undefined}>
                {PARTNERS.map((p) => (
                  <i key={p.name} role={copy ? undefined : "listitem"}>
                    <svg viewBox={p.v} fill={p.c} aria-hidden="true">
                      <path d={p.d} />
                    </svg>
                    {p.name}
                  </i>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

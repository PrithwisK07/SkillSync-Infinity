export default function Team() {
  return (
    <section className="tm" id="team" data-tone="light" aria-label="Meet the team">
      <div className="tm-hold" id="tmTrack">
        <div className="tm-page" id="tmPage">
          <div className="tm-intro">
            <h2>Meet the team</h2>
            <h3 className="tm-count">
              Seven people,
              <br />
              one team
            </h3>
            <p className="tm-lead">
              The people behind SkillSync Infinity keep looking for better ways to help learners grow and brands get
              noticed.
            </p>
            <p className="tm-sub">
              Courses, live classes, projects, mentoring and a digital marketing agency, run by one team.
            </p>
            <p className="tm-tap">Tap a name to meet them.</p>
          </div>
          <ul className="tm-list" id="tmList">
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="0">
                <span>Rashmi Raj</span>
                <span>Founder</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="1">
                <span>Abhishek Prakash</span>
                <span>Chief Executive Officer</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="2">
                <span>Abhay Prakash</span>
                <span>Chief Operating Officer</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="3">
                <span>Ananya Mayekar</span>
                <span>Chief Marketing Officer</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="4">
                <span>Arvind Kumar</span>
                <span>Chief Human Resources Officer</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="5">
                <span>Alok Prakash</span>
                <span>Sales Head</span>
              </button>
            </li>
            <li>
              <button type="button" aria-haspopup="dialog" className="tm-row" data-i="6">
                <span>Prithwis Karmakar</span>
                <span>Tech Lead</span>
              </button>
            </li>
          </ul>
          <canvas className="tm-card" id="tmCard" aria-hidden="true" />
        </div>
        <div className="tm-rest" />
      </div>
    </section>
  );
}

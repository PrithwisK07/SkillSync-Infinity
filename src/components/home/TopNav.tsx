export default function TopNav() {
  return (
    <header className="topnav" id="nav">
      <button
        className="tn-toggle"
        id="burger"
        type="button"
        aria-expanded="false"
        aria-controls="menu"
        aria-label="Open menu"
      >
        <span className="tn-lines" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="tn-word" aria-hidden="true">
          Close
        </span>
        <span className="tn-hint" aria-hidden="true">
          Menu
        </span>
      </button>{" "}
      <button className="tn-logo" type="button" data-go="top" aria-label="SkillSync Infinity, back to the top">
        <svg viewBox="0 0 32 24" aria-hidden="true">
          <path
            d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
        <span>SkillSync</span>
      </button>{" "}
      <a className="tn-right" href="https://skillsyncinfinity.com/contact#enquire" target="_blank" rel="noopener">
        <span className="tn-long">Free counselling</span>
        <span className="tn-short">Enquire</span>
        <svg className="tn-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 9.5l7-7M3.5 2.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </a>
    </header>
  );
}

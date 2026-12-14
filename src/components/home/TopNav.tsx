import BrandLogo from "@/components/shared/BrandLogo";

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
        <BrandLogo />
      </button>{" "}
      <a className="tn-right" href="/contact#enquire" target="_top">
        <span className="tn-long">Free counselling</span>
        <span className="tn-short">Enquire</span>
        <svg className="tn-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 9.5l7-7M3.5 2.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </a>
    </header>
  );
}

export default function AboutNav() {
  return (
    <header className="nav" id="nav">
      <button className="logo" id="home" type="button" aria-label="SkillSync Infinity, back to the home page">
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
      <nav className="links" aria-label="Main">
        <a href="/" data-go="home">
          Home
        </a>{" "}
        <a href="/courses" data-go="courses">
          Courses
        </a>{" "}
        <a href="/blog" data-go="blog">
          Blog
        </a>{" "}
        <a href="#top" aria-current="page">
          About us
        </a>
      </nav>{" "}
      <a className="contact" href="https://skillsyncinfinity.com/contact" target="_blank" rel="noopener">
        Contact us
      </a>
    </header>
  );
}

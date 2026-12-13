/* The same bar as the About page. "Contact us" is marked current only on the contact page itself. */
export default function ContactNav({ current = "contact" }: { current?: "contact" | null }) {
  return (
    <header className="nav" id="nav">
      <a className="logo" href="/" aria-label="SkillSync Infinity, back to the home page">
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
      </a>{" "}
      <nav className="links" aria-label="Main">
        <a href="/">Home</a> <a href="/courses">Courses</a> <a href="/blog">Blog</a> <a href="/about">About us</a>
      </nav>{" "}
      {current === "contact" ? (
        <a className="contact" href="#top" aria-current="page">
          Contact us
        </a>
      ) : (
        <a className="contact" href="/contact">
          Contact us
        </a>
      )}
    </header>
  );
}

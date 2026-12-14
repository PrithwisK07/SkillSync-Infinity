/* The same bar as the other pages, with the SkillSync Infinity logo image in place of the small mark. */
export default function LegalNav() {
  return (
    <header className="nav" id="nav">
      <a className="logo logo-img" href="/" aria-label="SkillSync Infinity, back to the home page">
        <img src="/brand/logo-horizontal.webp" alt="SkillSync Infinity" width={544} height={144} decoding="async" />
      </a>{" "}
      <nav className="links" aria-label="Main">
        <a href="/">Home</a> <a href="/courses">Courses</a> <a href="/blog">Blog</a> <a href="/about">About us</a>
      </nav>{" "}
      <a className="contact" href="/contact">
        Contact us
      </a>
    </header>
  );
}

import BrandLogo from "@/components/shared/BrandLogo";

/* The same bar as the other pages. */
export default function LegalNav() {
  return (
    <header className="nav" id="nav">
      <a className="logo" href="/" aria-label="SkillSync Infinity, back to the home page">
        <BrandLogo />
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

import BrandLogo from "@/components/shared/BrandLogo";
/* The same bar as the About page. "Contact us" is marked current only on the contact page itself. */
export default function ContactNav({ current = "contact" }: { current?: "contact" | null }) {
  return (
    <header className="nav" id="nav">
      <a className="logo" href="/" aria-label="SkillSync Infinity, back to the home page">
        <BrandLogo />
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

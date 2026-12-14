import BrandLogo from "@/components/shared/BrandLogo";
export default function AboutNav() {
  return (
    <header className="nav" id="nav">
      <button className="logo" id="home" type="button" aria-label="SkillSync Infinity, back to the home page">
        <BrandLogo />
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
      <a className="contact" href="/contact" target="_top">
        Contact us
      </a>
    </header>
  );
}

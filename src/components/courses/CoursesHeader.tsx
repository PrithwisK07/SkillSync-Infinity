import BrandLogo from "@/components/shared/BrandLogo";

export default function CoursesHeader() {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="#library">
          <BrandLogo />
          <small>Courses</small>
        </a>{" "}
        <nav id="barnav" aria-label="Sections">
          <a href="#programmes">Programmes</a>
          <a href="#sprints">Weekend sprints</a>
          <a href="#all">All courses</a>
        </nav>{" "}
        <button className="pill" type="button" id="home">
          Back to home
        </button>
      </div>
    </header>
  );
}

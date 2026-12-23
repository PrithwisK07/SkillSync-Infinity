import BrandLogo from "@/components/shared/BrandLogo";

/** `base` is "/courses" on the separate course pages; on /courses itself the links only change the hash. */
export default function CoursesHeader({ base = "" }: { base?: string }) {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href={`${base}#library`}>
          <BrandLogo />
          <small>Courses</small>
        </a>{" "}
        <nav id="barnav" aria-label="Sections">
          <a href={`${base}#programmes`}>Programmes</a>
          <a href={`${base}#sprints`}>Weekend sprints</a>
          <a href={`${base}#all`}>All courses</a>
        </nav>{" "}
        <button className="pill" type="button" id="home">
          Back to home
        </button>
      </div>
    </header>
  );
}

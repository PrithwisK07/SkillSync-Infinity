export default function CoursesHeader() {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="#library">
          <svg viewBox="0 0 32 24" aria-hidden="true">
            <path
              d="M16 12C12 6 3 5 3 12s9 6 13 0 13-7 13 0-9 6-13 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
          {"SkillSync "}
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

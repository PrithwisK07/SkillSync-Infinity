export default function Layers() {
  return (
    <>
      <div
        className="blog-layer"
        id="blogLayer"
        role="dialog"
        aria-modal="true"
        aria-label="SkillSync Infinity Journal"
        inert
      >
        <i className="blog-sheet blog-lilac" />
        <i className="blog-sheet blog-lime" />{" "}
        <div className="blog-sheet blog-page">
          <iframe id="blogFrame" title="SkillSync Infinity Journal" />
        </div>
      </div>
      <div
        className="blog-layer"
        id="aboutLayer"
        role="dialog"
        aria-modal="true"
        aria-label="About SkillSync Infinity"
        inert
      >
        <i className="blog-sheet blog-lilac" />
        <i className="blog-sheet blog-lime" />{" "}
        <div className="blog-sheet blog-page">
          <iframe id="aboutFrame" title="About SkillSync Infinity" />
        </div>
      </div>
      <div
        className="blog-layer"
        id="coursesLayer"
        role="dialog"
        aria-modal="true"
        aria-label="SkillSync Infinity Courses"
        inert
      >
        <i className="blog-sheet blog-lilac" />
        <i className="blog-sheet blog-lime" />{" "}
        <div className="blog-sheet blog-page">
          <iframe id="coursesFrame" title="SkillSync Infinity Courses" />
        </div>
      </div>
    </>
  );
}

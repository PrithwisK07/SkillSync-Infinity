import BrandLogo from "@/components/shared/BrandLogo";

export default function BlogHeader() {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href="#library">
          <BrandLogo />
          <small>Journal</small>
        </a>{" "}
        <nav id="barnav" aria-label="Topics" />{" "}
        <button className="pill" type="button" id="home">
          Back to home
        </button>
      </div>
    </header>
  );
}

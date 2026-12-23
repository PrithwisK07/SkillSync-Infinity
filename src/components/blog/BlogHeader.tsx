import BrandLogo from "@/components/shared/BrandLogo";
import { CATS } from "@/data/journal";
import { key } from "@/lib/blog/template";

/** `base` is "/blog" on the separate article pages; on /blog itself the links only change the hash. */
export default function BlogHeader({ base = "" }: { base?: string }) {
  return (
    <header className="bar">
      <div className="wrap">
        <a className="logo" href={`${base}#library`}>
          <BrandLogo />
          <small>Journal</small>
        </a>{" "}
        <nav id="barnav" aria-label="Topics">
          {CATS.map((c) => (
            <a key={c} href={`${base}#${key(c)}`}>
              {c}
            </a>
          ))}
        </nav>{" "}
        <button className="pill" type="button" id="home">
          Back to home
        </button>
      </div>
    </header>
  );
}

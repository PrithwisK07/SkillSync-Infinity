import BlogHeader from "@/components/blog/BlogHeader";
import BlogEngine from "@/components/blog/BlogEngine";
import BlogNoscript from "@/components/blog/BlogNoscript";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbs, journal, organization } from "@/lib/structured-data";
import SiteFooter from "@/components/shared/SiteFooter";

export default function BlogPage() {
  return (
    <>
      <JsonLd data={[organization, journal, breadcrumbs([["Home", "/"], ["Journal", "/blog"]])]} />
      <BlogHeader />
      {/* the engine draws the library / article / reading views into #view */}
      <main id="view">
        <BlogNoscript />
      </main>
      <SiteFooter page="blog" />
      <BlogEngine />
    </>
  );
}

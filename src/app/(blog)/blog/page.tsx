import BlogHeader from "@/components/blog/BlogHeader";
import BlogEngine from "@/components/blog/BlogEngine";
import SiteFooter from "@/components/shared/SiteFooter";

export default function BlogPage() {
  return (
    <>
      <BlogHeader />
      {/* the engine draws the library / article / reading views into #view */}
      <main id="view" />
      <SiteFooter page="blog" />
      <BlogEngine />
    </>
  );
}

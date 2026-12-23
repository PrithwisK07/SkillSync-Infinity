import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleEngine from "@/components/blog/ArticleEngine";
import BlogHeader from "@/components/blog/BlogHeader";
import JsonLd from "@/components/shared/JsonLd";
import SiteFooter from "@/components/shared/SiteFooter";
import { ARTICLES } from "@/data/articles";
import { ARTICLE_SEO, UPDATED } from "@/data/article-seo";
import { articleFaq, POSTS, readingHtml } from "@/lib/blog/template";
import { buildMetadata } from "@/lib/seo";
import { isoDate } from "@/lib/site";
import { blogPosting, breadcrumbs, faqPage, organization } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

// Every article is built ahead; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }: { slug: string }) => ({ slug }));

/** The article with its text and search title; a missing one stops the build instead of publishing an empty page. */
function load(slug: string) {
  const post = POSTS.find((p: { slug: string }) => p.slug === slug) ?? notFound();
  const text = ARTICLES[slug]?.trim();
  const seo = ARTICLE_SEO[slug];
  if (!text || !seo) throw new Error(`"${slug}" is in data/journal.ts but has no text in data/articles.ts or no entry in data/article-seo.ts`);
  return { post, text, seo };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post, seo } = load((await params).slug);
  return buildMetadata({
    title: seo.title,
    absoluteTitle: true,
    description: seo.description,
    path: `/blog/${post.slug}`,
    image: "blog.jpg",
    imageAlt: "The SkillSync Infinity Journal: ideas worth putting to work",
    keywords: [],
    article: {
      published: isoDate(post.date),
      modified: UPDATED[post.slug] ? isoDate(UPDATED[post.slug]) : undefined,
      section: post.cat,
    },
  });
}

export default async function ArticlePage({ params }: Props) {
  const { post, text } = load((await params).slug);
  const faq = articleFaq(text);
  return (
    <>
      <JsonLd
        data={[
          organization,
          { "@context": "https://schema.org", ...blogPosting(post) },
          ...(faq.length ? [faqPage(faq)] : []),
          breadcrumbs([["Home", "/"], ["Journal", "/blog"], [post.title, `/blog/${post.slug}`]]),
        ]}
      />
      <BlogHeader base="/blog" />
      <main id="view" dangerouslySetInnerHTML={{ __html: readingHtml(post, text, UPDATED[post.slug]) }} />
      <SiteFooter page="article" />
      <ArticleEngine />
    </>
  );
}

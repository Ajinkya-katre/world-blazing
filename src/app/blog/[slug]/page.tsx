import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { IconArrowLeft } from "@tabler/icons-react";
import { BLOG_POSTS, getBlogPostBySlug } from "@/constants/blog-data";
import { JsonLd, ORG_ID, SITE_URL, breadcrumbJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

/** "World Blazing Programming Institute" is added by the title template, so drop it and emoji from post titles. */
function cleanTitle(title: string) {
  return title
    .split("|")[0]
    .replace(/[\p{Extended_Pictographic}️]/gu, "")
    .trim();
}

/** Converts "17 December 2025", "2nd January 2026", "10 Jan 2026" to "2025-12-17". */
function toIsoDate(date: string) {
  const parsed = new Date(date.replace(/(\d+)(st|nd|rd|th)/i, "$1") + " UTC");
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const path = `/blog/${post.slug}`;
  const title = cleanTitle(post.title);
  const published = toIsoDate(post.date);

  return {
    title,
    description: post.description,
    alternates: { canonical: path },
    authors: [{ name: post.author }],
    openGraph: {
      title,
      description: post.description,
      url: path,
      type: "article",
      ...(published ? { publishedTime: published } : {}),
      authors: [post.author],
      images: [{ url: post.image, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: post.description },
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const title = cleanTitle(post.title);
  const url = `${SITE_URL}/blog/${post.slug}`;
  const published = toIsoDate(post.date);
  // The page already has an H1; demote any H1 inside the post body.
  const content = post.content.replace(/<(\/?)h1(\s|>)/gi, "<$1h2$2");

  return (
    <div className=" min-h-screen">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: title,
            description: post.description,
            image: `${SITE_URL}${post.image}`,
            ...(published ? { datePublished: published, dateModified: published } : {}),
            author: { "@type": "Person", name: post.author },
            publisher: { "@id": ORG_ID },
            mainEntityOfPage: url,
            inLanguage: "en-IN",
          },
          breadcrumbJsonLd([
            { name: "Blog", path: "/blog" },
            { name: title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <div className="sticky top-0 z-0 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/blog" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline" aria-label="blog">
            <IconArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>
        </div>
      </div>

      <div className="w-full h-[300px] pt-8 flex justify-center align-center overflow-hidden">
        <Image src={post.image} alt={title} height={300} width={600} priority className=" object-cover" />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 mb-4">
            <span>👤 {post.author}</span>
            <span>•</span>
            <time dateTime={published}>{post.date}</time>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold text-neutral-900 dark:text-white mb-6">{post.title}</h1>
        </div>

        <div className="prose dark:prose-invert max-w-none">
          <div className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300" dangerouslySetInnerHTML={{ __html: content }} />
        </div>

        <div className="mt-16 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:underline font-semibold" aria-label="back to all posts">
            ← Back to all posts
          </Link>
        </div>
      </article>
    </div>
  );
}

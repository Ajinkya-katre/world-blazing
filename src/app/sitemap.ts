import type { MetadataRoute } from "next";
import coursesData from "@/constants/courses.json";
import type { Course } from "@/lib/interface/courses";
import { BLOG_POSTS } from "@/constants/blog-data";
import { SITE_URL } from "@/lib/seo";

// Built from the same data the pages use, so the sitemap can't drift from the real routes.
// lastModified is only set where we know a real date (blog posts); a fake "today" date
// on every URL teaches Google to ignore it.

const STATIC_PATHS = [
  "/",
  "/courses",
  "/about-us",
  "/placements",
  "/contact-us",
  "/book-demo",
  "/blog",
  "/gallery",
  "/privacy-policy",
  "/terms-and-conditions",
];

function toDate(date: string) {
  const parsed = new Date(date.replace(/(\d+)(st|nd|rd|th)/i, "$1") + " UTC");
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const courses = (coursesData as Course[]).map((c) => ({
    url: `${SITE_URL}/courses/${c.slug}`,
  }));

  const posts = BLOG_POSTS.map((p) => ({
    url: `${SITE_URL}/blog/${p.slug}`,
    lastModified: toDate(p.date),
  }));

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` })),
    ...courses,
    ...posts,
  ];
}

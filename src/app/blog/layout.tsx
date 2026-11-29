import type { Metadata } from "next";

const description =
  "Career guides, course roadmaps and IT job advice for students in Pune, from the trainers at World Blazing Programming Institute, Hadapsar.";

// Applies to /blog. Post pages (/blog/[slug]) override all of these in generateMetadata.
export const metadata: Metadata = {
  // A plain string here would stop the root title template reaching /blog/[slug],
  // so define both the /blog title and the template again for posts.
  title: {
    default: "IT Career Blog: Guides & Roadmaps",
    template: "%s | World Blazing Programming Institute",
  },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title: "IT Career Blog | World Blazing Programming Institute", description, url: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}

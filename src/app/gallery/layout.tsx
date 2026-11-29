import type { Metadata } from "next";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

const description =
  "Photos of classrooms, certificate ceremonies and student activities at World Blazing Programming Institute, our IT training campus in Hadapsar, Pune.";

export const metadata: Metadata = {
  title: "Gallery: Classrooms & Student Life",
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { title: "Gallery | World Blazing Programming Institute", description, url: "/gallery" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Gallery", path: "/gallery" }])} />
      {children}
    </>
  );
}

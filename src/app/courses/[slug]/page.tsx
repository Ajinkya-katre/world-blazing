import type { Metadata } from "next";
import { notFound } from "next/navigation";
import coursesData from "@/constants/courses.json";
import type { Course } from "@/lib/interface/courses";
import CourseDetail from "@/components/courses/course-detail";
import { JsonLd, ORG_ID, SITE_URL, breadcrumbJsonLd } from "@/lib/seo";
import { getBlogPostBySlug } from "@/constants/blog-data";

const courses = coursesData as Course[];

type Props = { params: Promise<{ slug: string }> };

// Only the slugs in courses.json exist; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};

  const path = `/courses/${course.slug}`;
  const title = `${course.title} Course in Pune`;
  const description = `${course.shortDescription} Classroom training at our Hadapsar, Pune campus with projects and placement support.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | World Blazing Programming Institute`,
      description,
      url: path,
      type: "website",
      images: course.image ? [{ url: course.image, alt: course.title }] : ["/og-image.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | World Blazing Programming Institute`,
      description,
    },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const url = `${SITE_URL}/courses/${course.slug}`;
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.title,
    description: course.shortDescription,
    url,
    ...(course.image ? { image: `${SITE_URL}${course.image}` } : {}),
    provider: { "@id": ORG_ID },
    ...(course.level ? { educationalLevel: course.level } : {}),
    ...(course.tools?.length ? { teaches: course.tools } : {}),
    inLanguage: "en-IN",
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: {
        "@type": "Place",
        name: "World Blazing Programming Institute, Hadapsar",
        address: "Aru Palace Building, 162/A1, Malwadi Road, Hadapsar Gaon, Pune 411028",
      },
    },
  };

  return (
    <>
      <JsonLd
        data={[
          courseJsonLd,
          breadcrumbJsonLd([
            { name: "Courses", path: "/courses" },
            { name: course.title, path: `/courses/${course.slug}` },
          ]),
        ]}
      />
      <CourseDetail
        course={course}
        relatedCourses={(course.relatedCourses ?? [])
          .map((s) => getCourse(s))
          .filter((c): c is Course => Boolean(c))
          .map((c) => ({ href: `/courses/${c.slug}`, title: c.title }))}
        relatedPosts={(course.relatedPosts ?? [])
          .map((s) => getBlogPostBySlug(s))
          .filter((p): p is NonNullable<typeof p> => Boolean(p))
          .map((p) => ({ href: `/blog/${p.slug}`, title: p.title }))}
      />
    </>
  );
}

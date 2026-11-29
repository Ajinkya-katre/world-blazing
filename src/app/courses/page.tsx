import CoursesOverview from "@/components/courses-overview";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata = {
  title: "IT Courses in Pune",
  description:
    "Explore job-oriented IT courses at World Blazing Programming Institute including Full Stack Development, Python, Testing, Data Analytics and Digital Marketing.",
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "IT Courses in Pune | World Blazing Programming Institute",
    description:
      "Explore job-oriented IT courses at World Blazing Programming Institute including Full Stack Development, Python, Testing, Data Analytics and Digital Marketing.",
    url: "/courses",
  },
};

export default function CoursesPage() {
  return (
    <main className="min-h-screen">
      <JsonLd data={breadcrumbJsonLd([{ name: "Courses", path: "/courses" }])} />
      <CoursesOverview headingAs="h1" />
    </main>
  );
}

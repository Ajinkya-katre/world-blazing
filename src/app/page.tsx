import { HeroSection } from "@/components/hero-section";
import dynamic from "next/dynamic";
import { studentReviews } from "@/constants/reviews";
import CoursesOverview from "@/components/courses-overview";
import HomeAboutSection from "@/components/home-about-section";
import FreeDemoCTA from "@/components/free-demo-cta";
import ReviewSources from "@/components/review-sources";

// Below-the-fold sections are split into their own JS chunks so they don't block the
// first render. They are still server-rendered (SSR), so their text stays crawlable.
const PlacementLogosSection = dynamic(() => import("@/components/placement-section"));
const AnimatedTestimonialsDemo = dynamic(() =>
  import("@/components/testimonials").then((m) => m.AnimatedTestimonialsDemo)
);
const InfiniteMovingCards = dynamic(() => import("@/components/infinitemovingcards"));
const YoutubeShortsSection = dynamic(() =>
  import("@/components/youtube-shorts-section").then((m) => m.YoutubeShortsSection)
);
const FAQSection = dynamic(() => import("@/components/faq-section"));

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "World Blazing Programming Institute | IT Courses in Hadapsar, Pune",
    description:
      "Job-oriented IT courses in Hadapsar, Pune: Full Stack, Python, Software Testing, Data Analytics and Digital Marketing, with placement support.",
    url: "/",
  },
};

export default function Page() {
  return (
    <>
      <HeroSection />
      <FreeDemoCTA />
      <HomeAboutSection />

      <ReviewSources />
      <CoursesOverview />
      <PlacementLogosSection />
      <section className="py-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-5xl text-center font-bold text-neutral-800 dark:text-neutral-200">
          Meet Your Trainers
        </h2>
        <AnimatedTestimonialsDemo />
      </section>
      <section className="py-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-5xl text-center font-bold text-neutral-800 dark:text-neutral-200">
          What Our Students Say
        </h2>
        <InfiniteMovingCards items={studentReviews} />
      </section>
      <YoutubeShortsSection />
      <FAQSection />
    </>
  );
}

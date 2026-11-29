import BookDemoForm from "@/components/book-demo/book-demo-form";
import DemoHero from "@/components/book-demo/demo-hero";
import TrustStrip from "@/components/book-demo/trust-strip";

export const metadata = {
  title: "Book a Free Demo Class",
  description:
    "Book a free demo class at World Blazing Programming Institute Hadapsar Pune. Learn Python, Full Stack, Data Science & more.",
  alternates: { canonical: "/book-demo" },
  openGraph: {
    title: "Book a Free Demo Class | World Blazing Programming Institute",
    description:
      "Book a free demo class at World Blazing Programming Institute Hadapsar Pune. Learn Python, Full Stack, Data Science & more.",
    url: "/book-demo",
  },
};

export default function BookDemoPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950">
      <DemoHero />
      <BookDemoForm />
      <TrustStrip />
    </main>
  );
}

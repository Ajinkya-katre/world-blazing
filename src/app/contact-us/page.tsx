import ContactUsSection from "@/components/contact-us";

export const metadata = {
  title: "Contact Us & Free Demo Class",
  description:
    "Contact World Blazing Programming Institute in Hadapsar Pune for free demo classes, IT course details, fees, batch timings and career guidance.",
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: "Contact Us & Free Demo Class | World Blazing Programming Institute",
    description:
      "Contact World Blazing Programming Institute in Hadapsar Pune for free demo classes, IT course details, fees, batch timings and career guidance.",
    url: "/contact-us",
  },
};

export default function ContactUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      
      <ContactUsSection scriptUrl="https://script.google.com/macros/s/AKfycbxJOYfKdsWgqZAwNpCBv4xt8WCsC1UW1Gadok6jcEmRi-b2aYIt5EGu-bUfBnnzeOHl/exec" linkType="contact-us"  />
    </div>
  );
}

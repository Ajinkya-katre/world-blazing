import  TimelineSection  from "@/components/timeline";

export const metadata = {
  title: "About Our IT Institute",
  description:
    "Learn about World Blazing Programming Institute, our mission, expert trainers, classroom teaching approach and commitment to building successful IT careers in Pune.",
  alternates: { canonical: "/about-us" },
  openGraph: {
    title: "About Our IT Institute | World Blazing Programming Institute",
    description:
      "Learn about World Blazing Programming Institute, our mission, expert trainers, classroom teaching approach and commitment to building successful IT careers in Pune.",
    url: "/about-us",
  },
};


const courseLinks = [
  { href: "/courses/full-stack-web-development-course-in-hadapsar-pune", label: "Full Stack Web Development" },
  { href: "/courses/python-classes-in-hadapsar-pune", label: "Python Programming" },
  { href: "/courses/software-testing-course-in-hadapsar-pune", label: "Software Testing" },
  { href: "/courses/data-analytics-course-in-hadapsar-pune", label: "Data Analytics" },
];

const h2 = "text-2xl font-semibold mt-10 mb-3 text-neutral-900 dark:text-neutral-50";
const p = "text-gray-600 dark:text-gray-400 mb-4 leading-relaxed";
const a = "text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:no-underline";

export default function AboutUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">About World Blazing Programming Institute</h1>
      <div className="max-w-3xl">
        <p className={p}>
          World Blazing Programming Institute is a classroom-based IT training institute in Hadapsar, Pune.
          We help students, fresh graduates and working professionals learn programming, software testing
          and data skills that are used in real jobs, and we support them as they prepare to apply for
          their first or next role in the IT industry.
        </p>
        <p className={p}>
          Many of our learners come to us after finishing a degree that taught theory but very little
          hands-on coding. Others are switching careers from a non-IT background. Our goal is the same for
          both: build strong fundamentals, practise them on real projects, and become confident enough to
          explain that work in an interview.
        </p>

        <h2 className={h2}>How we teach</h2>
        <p className={p}>
          Training at World Blazing Programming Institute is practical first. Every topic is explained in
          class and then immediately applied in lab exercises, so students write code from the very first week
          instead of only watching slides.
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400 mb-4">
          <li>
            <strong>Classroom training:</strong> regular in-person sessions at our Hadapsar centre, where
            students can ask questions and get help with their code on the spot.
          </li>
          <li>
            <strong>Practical projects:</strong> students build projects through the course, which become
            part of their portfolio and give them something concrete to show recruiters.
          </li>
          <li>
            <strong>Small-group mentoring:</strong> doubts are resolved in small groups so trainers can
            follow each student&apos;s progress and adjust the pace where needed.
          </li>
          <li>
            <strong>Interview preparation:</strong> resume reviews, mock interviews and practice with
            common technical and aptitude questions as students approach the end of their course.
          </li>
        </ul>
        <p className={p}>
          We believe that understanding why something works matters as much as knowing how to type it. That
          is why trainers spend time on problem solving, debugging and reading other people&apos;s code, the
          skills that make day-to-day development work easier.
        </p>

        <h2 className={h2}>Courses we offer</h2>
        <p className={p}>
          Our programmes cover the most common entry points into IT careers. Popular options include:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-400 mb-4">
          {courseLinks.map((c) => (
            <li key={c.href}>
              <a href={c.href} className={a}>{c.label}</a>
            </li>
          ))}
        </ul>
        <p className={p}>
          Each course has its own syllabus, duration and project list. You can compare all of them on
          our <a href="/courses" className={a}>courses page</a>. If you are unsure which path suits you, our
          counsellors can talk through your background and goals with you before you enrol.
        </p>

        <h2 className={h2}>Who our courses are for</h2>
        <p className={p}>
          Our batches typically include college students who want to get job-ready before graduating,
          graduates looking for their first IT role, and professionals from other fields who want to move
          into software development, testing or data analysis. No prior coding experience is required for
          beginner-level courses; we start from the basics and build up step by step.
        </p>

        <h2 className={h2}>Our journey so far</h2>
        <p className={p}>
          The timeline below shows how the institute has grown over the years, from its first batches in
          Hadapsar to the wider range of courses and placement support we offer today.
        </p>
      </div>

      <TimelineSection />

      <div className="max-w-3xl">
        <h2 className={h2}>Visit our institute</h2>
        <p className={p}>
          The best way to understand how we teach is to visit the centre, meet a trainer and see a class in
          progress. You are welcome to drop in during our working hours.
        </p>
        <address className="not-italic text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
          <strong>World Blazing Programming Institute</strong><br />
          Aru Palace Building, 162/A1, Malwadi Road,<br />
          Hadapsar Gaon, Pune 411028<br />
          Phone: <a href="tel:+918459816185" className={a}>+91 8459816185</a><br />
          Email: <a href="mailto:worldblazinginstitute@gmail.com" className={a}>worldblazinginstitute@gmail.com</a>
        </address>
        <p className={p}>
          Opening hours: Monday to Friday, 9:30 am to 9:00 pm; Saturday, 9:00 am to 7:00 pm.
        </p>
        <p className={p}>
          Students on our Google Maps listing have rated the institute 4.9 out of 5 from 235 reviews.
        </p>

        <div className="mt-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6">
          <h2 className="text-xl font-semibold mb-2 text-neutral-900 dark:text-neutral-50">Talk to us</h2>
          <p className={p}>
            Have a question about a course, batch timings or fees? Get in touch and our team will help you
            choose the right programme.
          </p>
          <a
            href="/contact-us"
            className="inline-block rounded-full bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
          >
            Contact us
          </a>
        </div>
      </div>
    </div>
  );
}

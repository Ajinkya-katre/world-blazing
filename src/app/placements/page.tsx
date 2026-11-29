import PlacementSection from "@/components/placements-section";

export const metadata = {
  title: "Placements & Success Stories",
  description:
    "View placement support, student success stories and career guidance offered by World Blazing Programming Institute in Hadapsar Pune.",
  alternates: { canonical: "/placements" },
  openGraph: {
    title: "Placements & Success Stories | World Blazing Programming Institute",
    description:
      "View placement support, student success stories and career guidance offered by World Blazing Programming Institute in Hadapsar Pune.",
    url: "/placements",
  },
};


const h2 = "text-2xl font-semibold mt-10 mb-3 text-neutral-900 dark:text-neutral-50";
const p = "text-gray-600 dark:text-gray-400 mb-4 leading-relaxed";
const a = "text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:no-underline";

const steps = [
  {
    title: "Resume building",
    text: "Trainers help you write a clear, one-page resume that highlights your skills, projects and education. We review drafts with you and tailor the resume to the roles you are applying for, whether that is developer, tester or analyst.",
  },
  {
    title: "Portfolio projects",
    text: "During the course you build practical projects that you can show to recruiters. We guide you in presenting them well, for example on GitHub with a short description of what you built, the tools you used and what you learned.",
  },
  {
    title: "Aptitude and technical preparation",
    text: "Many company hiring processes start with an aptitude or coding test. We practise quantitative aptitude, logical reasoning and common programming questions so that the first round does not hold you back.",
  },
  {
    title: "Mock interviews",
    text: "Before you face real interviews, you go through mock technical and HR interviews. You get honest feedback on your answers, communication and how you explain your projects, and then practise again.",
  },
  {
    title: "Job alerts and referrals",
    text: "We share relevant job openings and walk-in drives with our students and, where possible, pass on referrals. You stay responsible for applying and attending, and we help you prepare for each opportunity.",
  },
];

export default function Placements() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-6">Placement Support</h1>
      <div className="max-w-3xl">
        <p className={p}>
          Learning to code is only half the journey. The other half is turning those skills into a job
          offer. At World Blazing Programming Institute in Hadapsar, Pune, placement support is built into
          our courses so that students are ready for the hiring process by the time they finish training.
        </p>
        <p className={p}>
          We do not promise guaranteed jobs. What we do offer is a structured preparation process, regular
          practice and personal guidance, so that you can apply with confidence and perform well in
          interviews.
        </p>

        <h2 className={h2}>How our placement support works</h2>
        <ol className="list-decimal pl-6 space-y-4 text-gray-600 dark:text-gray-400 mb-4">
          {steps.map((s) => (
            <li key={s.title}>
              <strong className="text-neutral-900 dark:text-neutral-100">{s.title}:</strong> {s.text}
            </li>
          ))}
        </ol>

        <h2 className={h2}>Who can use placement support</h2>
        <p className={p}>
          Placement support is available to students enrolled in our career courses, including{" "}
          <a href="/courses/full-stack-web-development-course-in-hadapsar-pune" className={a}>Full Stack Web Development</a>,{" "}
          <a href="/courses/python-classes-in-hadapsar-pune" className={a}>Python</a>,{" "}
          <a href="/courses/software-testing-course-in-hadapsar-pune" className={a}>Software Testing</a> and{" "}
          <a href="/courses/data-analytics-course-in-hadapsar-pune" className={a}>Data Analytics</a>. Freshers,
          final-year students and career switchers all go through the same preparation steps, with guidance
          adjusted to each person&apos;s background.
        </p>

        <h2 className={h2}>What we expect from students</h2>
        <p className={p}>
          Placement preparation works best when students stay involved. We ask learners to complete their
          assignments and projects, attend mock interview sessions, keep their resume up to date and apply
          actively to the openings we share. Students who put in consistent effort get the most out of the
          process.
        </p>
      </div>

      <PlacementSection />

      <div className="max-w-3xl">
        <h2 className={h2}>Talk to a counsellor</h2>
        <p className={p}>
          Want to know which course fits your career goal, or how placement preparation works for your
          batch? Visit us at Aru Palace Building, 162/A1, Malwadi Road, Hadapsar Gaon, Pune 411028, call{" "}
          <a href="tel:+918459816185" className={a}>+91 8459816185</a>, or{" "}
          <a href="/contact-us" className={a}>send us a message</a>. You can also browse all{" "}
          <a href="/courses" className={a}>courses</a>.
        </p>
      </div>
    </div>
  );
}

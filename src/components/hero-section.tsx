import Link from "next/link";
import {
  IconArrowRight,
  IconBrandGoogle,
  IconCalendarEvent,
  IconCheck,
  IconClock,
  IconMapPin,
  IconStarFilled,
} from "@tabler/icons-react";
import coursesData from "@/constants/courses.json";
import type { Course } from "@/lib/interface/courses";
import HeroCallLink from "@/components/hero-call-link";

/*
 * Homepage hero.
 * Server component on purpose: the H1 and copy are the LCP elements, so they ship as
 * plain HTML with no JS, no fade-in and no mouse-tracking. The background is pure CSS.
 */

const courses = coursesData as Course[];

// Most searched / most enquired courses first.
const FEATURED = [
  "full-stack-web-development-course-in-hadapsar-pune",
  "python-classes-in-hadapsar-pune",
  "software-testing-course-in-hadapsar-pune",
  "data-analytics-course-in-hadapsar-pune",
];
const featured = FEATURED.map((s) => courses.find((c) => c.slug === s)).filter(
  (c): c is Course => Boolean(c)
);

const HIGHLIGHTS = [
  "Classroom batches at our Hadapsar campus, with online option",
  "Build real portfolio projects, not just theory",
  "Resume, mock interview and placement guidance",
  "Beginner friendly: non-IT graduates welcome",
];

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/GAtmoqsoZuSFFbHC6";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-neutral-950">
      {/* Decorative CSS-only background (no JS) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl dark:bg-blue-500/25" />
        <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl dark:bg-fuchsia-500/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(120,120,120,0.12)_1px,transparent_0)] [background-size:24px_24px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:pb-20">
        {/* ---------- Left: message ---------- */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-300">
            <IconMapPin className="h-3.5 w-3.5" aria-hidden="true" />
            World Blazing Programming Institute · Hadapsar, Pune
          </p>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.4rem] dark:text-white">
            Job-Ready IT Courses in{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
              Hadapsar, Pune
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
            Learn Full Stack Development, Python, Software Testing, Data Analytics and Digital
            Marketing through hands-on classroom training, real projects and interview
            preparation, from your first line of code to your first job application.
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                  <IconCheck className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/book-demo"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-600/25 transition hover:brightness-110"
            >
              <IconCalendarEvent className="h-5 w-5" aria-hidden="true" />
              Book a Free Demo Class
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-300 bg-white/70 px-6 py-3.5 text-base font-semibold text-neutral-900 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900/70 dark:text-white dark:hover:bg-neutral-800"
            >
              Explore All Courses
              <IconArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>

          {/* Trust row: only verifiable facts */}
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
            >
              <IconBrandGoogle className="h-4 w-4" aria-hidden="true" />
              <span className="flex text-amber-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStarFilled key={i} className="h-4 w-4" />
                ))}
              </span>
              <span>
                <strong className="text-neutral-900 dark:text-white">4.9</strong> from 235 Google reviews
              </span>
            </a>
            <HeroCallLink />
          </div>
        </div>

        {/* ---------- Right: popular courses card ---------- */}
        <div className="rounded-3xl border border-neutral-200 bg-white/80 p-5 shadow-xl shadow-neutral-900/5 backdrop-blur sm:p-6 dark:border-neutral-800 dark:bg-neutral-900/80">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-neutral-900 dark:text-white">Popular courses</h2>
            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
              Offline + Online
            </span>
          </div>

          <ul className="mt-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {featured.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/courses/${c.slug}`}
                  className="group flex items-center justify-between gap-4 py-3.5"
                >
                  <div>
                    <p className="font-semibold text-neutral-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {c.title}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="inline-flex items-center gap-1">
                        <IconClock className="h-3.5 w-3.5" aria-hidden="true" />
                        {c.duration}
                      </span>
                      <span>{c.level}</span>
                    </p>
                  </div>
                  <IconArrowRight
                    className="h-5 w-5 shrink-0 text-neutral-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-600"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-800/60">
              <p className="text-xl font-bold text-neutral-900 dark:text-white">{courses.length}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Career courses</p>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-800/60">
              <p className="text-xl font-bold text-neutral-900 dark:text-white">Free</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Demo class</p>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-800/60">
              <p className="text-xl font-bold text-neutral-900 dark:text-white">EMI</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Instalments</p>
            </div>
          </div>

          <Link
            href="/courses"
            className="mt-4 block text-center text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
          >
            See all {courses.length} courses
          </Link>
        </div>
      </div>
    </section>
  );
}

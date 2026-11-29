"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  IconArrowRight,
  IconBriefcase,
  IconCalendarEvent,
  IconChartBar,
  IconClock,
  IconDeviceLaptop,
} from "@tabler/icons-react";
import { pushCourseSelection } from "@/utils/dataLayer";
import { cn } from "@/lib/utils";
import coursesData from "@/constants/courses.json";
import type { Course } from "@/lib/interface/courses";

interface CoursesSectionProps {
  courses?: Course[];
  className?: string;
  /** Use "h1" when this section is the main content of the page (/courses). */
  headingAs?: "h1" | "h2";
}

/* Group the raw categories into a few career paths students understand. */
const PATHS = [
  { id: "all", label: "All courses", match: () => true },
  { id: "web", label: "Web Development", match: (c: string) => c === "Web Development" },
  { id: "data", label: "Data & Analytics", match: (c: string) => c.startsWith("Data") },
  { id: "programming", label: "Programming", match: (c: string) => c.startsWith("Programming") },
  { id: "testing", label: "Software Testing", match: (c: string) => c === "Testing" },
  { id: "marketing", label: "Digital Marketing", match: (c: string) => c === "Digital Marketing" },
  { id: "business", label: "Business Tools", match: (c: string) => c === "Business Tools" },
] as const;

type PathId = (typeof PATHS)[number]["id"];

export default function CoursesSection({
  courses = coursesData as Course[],
  className,
  headingAs: Heading = "h2",
}: CoursesSectionProps) {
  const [active, setActive] = useState<PathId>("all");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        PATHS.map((p) => [p.id, courses.filter((c) => p.match(c.category)).length])
      ) as Record<PathId, number>,
    [courses]
  );

  const visible = useMemo(() => {
    const path = PATHS.find((p) => p.id === active) ?? PATHS[0];
    return courses.filter((c) => path.match(c.category));
  }, [active, courses]);

  const track = (course: Course, location: string) => {
    try {
      pushCourseSelection({
        courseName: course.title,
        courseCategory: course.category,
        buttonLocation: location,
      });
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <section className={cn("w-full max-w-7xl mx-auto px-4 py-12 md:py-16", className)}>
      {/* ---------- Header ---------- */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Our programs
          </p>
          <Heading className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-5xl dark:text-white">
            {Heading === "h1" ? "IT Courses in Hadapsar, Pune" : "Choose Your IT Career Path"}
          </Heading>
          <p className="mt-4 text-base text-neutral-600 md:text-lg dark:text-neutral-300">
            Pick a career path, learn in the classroom or online, and build real projects that
            you can show in interviews.
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-3 text-center sm:w-auto">
          {[
            { k: String(courses.length), v: "Courses" },
            { k: "Free", v: "Demo class" },
            { k: "EMI", v: "Instalments" },
          ].map((s) => (
            <div
              key={s.v}
              className="rounded-2xl border border-neutral-200 bg-white/70 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/70"
            >
              <dt className="sr-only">{s.v}</dt>
              <dd className="text-xl font-bold text-neutral-900 dark:text-white">{s.k}</dd>
              <dd className="text-xs text-neutral-500 dark:text-neutral-400">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---------- Career path filter ---------- */}
      <div
        role="tablist"
        aria-label="Filter courses by career path"
        className="mt-8 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {PATHS.filter((p) => counts[p.id] > 0).map((p) => {
          const selected = active === p.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(p.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                selected
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/25"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-indigo-300 hover:text-indigo-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-indigo-700"
              )}
            >
              {p.label}
              <span className={cn("ml-1.5 text-xs", selected ? "text-indigo-100" : "text-neutral-400")}>
                {counts[p.id]}
              </span>
            </button>
          );
        })}
      </div>

      {/* ---------- Cards ---------- */}
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((course) => (
          <li
            key={course.slug}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-indigo-900"
          >
            {/* Image */}
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              {course.image && (
                <Image
                  src={course.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              )}
              {course.badge && (
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm">
                  {course.badge}
                </span>
              )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {course.category}
              </p>
              <h3 className="text-lg font-bold leading-snug text-neutral-900 dark:text-white">
                {/* Stretched link: the whole card is clickable, but the demo button below stays separate */}
                <Link
                  href={`/courses/${course.slug}`}
                  onClick={() => track(course, "course_card")}
                  className="after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:underline"
                >
                  {course.title}
                </Link>
              </h3>

              <p className="mt-2 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">
                {course.shortDescription}
              </p>

              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                <li className="inline-flex items-center gap-1.5">
                  <IconClock className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {course.duration}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <IconChartBar className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {course.level}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <IconDeviceLaptop className="h-4 w-4 text-indigo-500" aria-hidden="true" />
                  {course.mode}
                </li>
              </ul>

              {/* Career outcome */}
              <div className="mt-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-fuchsia-50 p-3.5 dark:from-indigo-950/50 dark:to-fuchsia-950/30">
                <p className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white">
                  <IconBriefcase className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  {course.role}
                </p>
                <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300">
                  Typical fresher salary:{" "}
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{course.salary}</span>
                </p>
              </div>

              {/* Actions */}
              <div className="mt-auto flex items-center gap-3 pt-5">
                <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-indigo-600 dark:bg-white dark:text-neutral-900 dark:group-hover:bg-indigo-500 dark:group-hover:text-white">
                  View course
                  <IconArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <Link
                  href="/book-demo"
                  onClick={() => track(course, "course_card_demo")}
                  className="relative z-10 inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-indigo-400 hover:text-indigo-700 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-indigo-600 dark:hover:text-indigo-300"
                >
                  <IconCalendarEvent className="h-4 w-4" aria-hidden="true" />
                  Free demo
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

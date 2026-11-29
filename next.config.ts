import type { NextConfig } from "next";

// Old course URLs (still in Google's index from the previous sitemap) -> real course pages.
const OLD_COURSE_SLUGS: Record<string, string> = {
  "full-stack-web-development": "full-stack-web-development-course-in-hadapsar-pune",
  "python-programming": "python-classes-in-hadapsar-pune",
  "software-testing": "software-testing-course-in-hadapsar-pune",
  "digital-marketing": "digital-marketing-course-in-hadapsar-pune",
  "data-science": "data-science-course-in-hadapsar-pune",
  "data-analytics": "data-analytics-course-in-hadapsar-pune",
  "java-full-stack": "java-full-stack-web-development-course-in-hadapsar-pune",
  "mern-stack": "mern-stack-web-development-course-in-hadapsar-pune",
  "mean-stack": "mean-stack-web-development-course-in-hadapsar-pune",
  "basic-programming": "programming-classes-in-hadapsar-pune",
  "excel-advanced": "excel-basic-to-advanced-course-in-hadapsar-pune",
  // misspelt slug that was live before
  "programming-clasess-in-hadapsar-pune": "programming-classes-in-hadapsar-pune",
};

// HSTS is already sent by Vercel. includeSubDomains/preload are left out on purpose:
// they're hard to undo and would break any subdomain that isn't on HTTPS.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async redirects() {
    return [
      ...Object.entries(OLD_COURSE_SLUGS).map(([from, to]) => ({
        source: `/courses/${from}`,
        destination: `/courses/${to}`,
        permanent: true,
      })),
      { source: "/digital-marketing", destination: "/courses/digital-marketing-course-in-hadapsar-pune", permanent: true },
    ];
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

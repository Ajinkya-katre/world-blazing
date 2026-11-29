export const SITE_URL = "https://www.worldblazing.com";
export const SITE_NAME = "World Blazing Programming Institute";
export const ORG_ID = `${SITE_URL}/#organization`;

type Crumb = { name: string; path: string };

/** BreadcrumbList JSON-LD for a page. Always starts at Home. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

/** Renders one or more JSON-LD objects as a script tag (server component safe). */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

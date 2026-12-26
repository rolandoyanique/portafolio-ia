import type { APIRoute } from "astro";
import { projectPaths, routes, type LocalizedPaths } from "../i18n/routes";
import { caseProjects } from "../lib/case-paths";

// Mapa del sitio con alternativas de idioma (hreflang) para cada página.
export const GET: APIRoute = ({ site }) => {
  const pages: LocalizedPaths[] = [
    routes.home,
    routes.cv,
    ...caseProjects.map((project) => projectPaths(project.slug))
  ];
  const url = (path: string) => new URL(path, site).href;
  const entries = pages.flatMap((paths) =>
    Object.values(paths).map(
      (path) =>
        `  <url>\n    <loc>${url(path)}</loc>\n` +
        Object.entries(paths)
          .map(([lang, alt]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(alt)}"/>\n`)
          .join("") +
        "  </url>"
    )
  );
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>"
  ].join("\n");
  return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
};

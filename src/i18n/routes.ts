import type { Locale } from "../content/schema";

export type LocalizedPaths = Record<Locale, string>;

export const routes = {
  home: { es: "/", en: "/en/" },
  cv: { es: "/cv/", en: "/en/cv/" }
} satisfies Record<string, LocalizedPaths>;

export const projectPaths = (slug: string): LocalizedPaths => ({
  es: `/proyectos/${slug}/`,
  en: `/en/projects/${slug}/`
});

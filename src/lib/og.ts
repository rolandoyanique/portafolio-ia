import { profile } from "../content/profile";
import { locales, type Locale } from "../content/schema";
import { caseProjects } from "./case-paths";

/** Una imagen de vista previa por página e idioma: inicio y cada caso de estudio. */
export const ogKeys = locales.flatMap((locale) => [`home-${locale}`, ...caseProjects.map((project) => `${project.slug}-${locale}`)]);

export const ogImagePath = (key: string) => `/images/og/${key}.jpg`;

export function ogContent(key: string) {
  const locale = key.slice(-2) as Locale;
  const slug = key.slice(0, -3);
  const project = caseProjects.find((item) => item.slug === slug);
  return { locale, project, profile };
}

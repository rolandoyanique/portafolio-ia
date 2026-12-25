import { profile } from "../content/profile";

/** Solo los proyectos con arquitectura documentada tienen página de caso. */
export const caseStaticPaths = () =>
  profile.projects.filter((project) => project.architecture).map((project) => ({ params: { slug: project.slug } }));

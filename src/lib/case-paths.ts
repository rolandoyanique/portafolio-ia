import { profile } from "../content/profile";

/** Solo los proyectos con arquitectura documentada tienen página de caso. */
export const caseProjects = profile.projects.filter((project) => project.architecture);

export const caseStaticPaths = () => caseProjects.map((project) => ({ params: { slug: project.slug } }));

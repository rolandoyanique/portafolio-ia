import type { Locale, Profile } from "../content/schema";
import { experienceByTech, formatDuration, formatYearMonth, monthsInPeriod, yearsSince } from "./format";

/** Perfil en Markdown. Lo usan llms.txt y el contexto del asistente: una sola versión en texto. */
export function profileToMarkdown(profile: Profile, locale: Locale, now = new Date()): string {
  const t = <T extends Record<Locale, string>>(value: T) => value[locale];
  const period = (start: string, end: string | null) =>
    `${formatYearMonth(start, locale)} – ${end ? formatYearMonth(end, locale) : locale === "es" ? "actualidad" : "present"}`;
  const es = locale === "es";

  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.roles.map((role) => t(role.title)).join(" | ")}`,
    "",
    t(profile.summary),
    "",
    `- ${es ? "Ubicación" : "Location"}: ${t(profile.location)}`,
    `- ${es ? "Experiencia" : "Experience"}: ${yearsSince(profile.careerStart, now)}+ ${es ? "años en desarrollo de software (desde 2014)" : "years in software development (since 2014)"}`,
    `- ${es ? "Disponibilidad" : "Availability"}: ${t(profile.availability)}`,
    `- ${es ? "Modalidad" : "Work mode"}: ${t(profile.workModes)} · ${profile.timezone}`,
    `- ${es ? "Stack principal" : "Core stack"}: ${profile.coreStack.join(", ")}`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.links.github}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    "",
    `## ${es ? "Roles" : "Roles"}`,
    ...profile.roles.map((role) => `- ${t(role.title)}: ${t(role.evidence)}`),
    "",
    `## ${es ? "Resultados" : "Results"}`,
    ...profile.metrics.map((metric) => `- ${metric.value} ${t(metric.label)}`),
    "",
    `## ${es ? "Experiencia" : "Experience"}`,
    ...profile.experience.flatMap((job) => [
      `### ${t(job.role)} · ${job.company} (${period(job.start, job.end)}; ${formatDuration(monthsInPeriod(job.start, job.end, now), locale)})`,
      ...(job.context ? [t(job.context)] : []),
      ...job.highlights.map((highlight) => `- ${t(highlight)}`),
      ...(job.tech.length ? [`- Stack: ${job.tech.join(", ")}`] : []),
      ""
    ]),
    `## ${es ? "Años de experiencia laboral por tecnología" : "Years of work experience by technology"}`,
    es
      ? "Calculado de los empleos de arriba, sin contar dos veces los periodos que se solapan. Lo que no figura aquí lo usó en proyectos personales o cursos."
      : "Computed from the jobs above, without double-counting overlapping periods. Anything not listed here comes from personal projects or courses.",
    ...experienceByTech(profile.experience, now).map(({ tech, months }) => `- ${tech}: ${formatDuration(months, locale)}`),
    "",
    `## ${es ? "Proyectos" : "Projects"}`,
    ...profile.projects.flatMap((project) => [
      `### ${t(project.title)}`,
      `${t(project.summary)} ${t(project.challenge)} ${t(project.outcome)}`,
      `- ${es ? "Rol" : "Role"}: ${t(project.role)}`,
      `- Stack: ${project.tech.join(", ")}`,
      ...(project.decisions ?? []).map((decision) => `- ${t(decision)}`),
      ...(project.repo ? [`- ${es ? "Código" : "Code"}: ${project.repo}`] : []),
      ...(project.demo ? [`- Demo: ${project.demo}`] : []),
      ""
    ]),
    `## Stack`,
    ...profile.skills.map((skill) => `- ${t(skill.group)}: ${skill.items.join(", ")}`),
    "",
    `## ${es ? "Cómo trabajo con IA" : "How I work with AI"}`,
    ...profile.aiWorkflow.map((step) => `- ${t(step.title)}: ${t(step.body)}`),
    "",
    `## ${es ? "Certificaciones" : "Certifications"}`,
    ...profile.certifications.map((cert) => `- ${cert.name} (${cert.issuer}, ${cert.date}, ID ${cert.credentialId})`),
    "",
    `## ${es ? "Cursos" : "Courses"}`,
    ...profile.training.flatMap((group) => [
      `### ${t(group.category)}`,
      ...group.courses.map((course) => `- ${course.name} (${course.issuer}, ${course.year}${course.hours ? `, ${course.hours} h` : ""})`)
    ]),
    "",
    `## ${es ? "Formación académica" : "Education"}`,
    ...profile.education.map((item) => `- ${t(item.title)}, ${item.institution} (${item.period}): ${t(item.status)}`),
    "",
    `## ${es ? "Idiomas" : "Languages"}`,
    ...profile.languages.map((language) => `- ${t(language.name)}: ${t(language.level)}`)
  ];
  return lines.join("\n");
}

import { z } from "astro/zod";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

const text = z.object({ es: z.string().min(1), en: z.string().min(1) });
export type LocalizedText = z.infer<typeof text>;

const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Formato YYYY-MM");

export const profileSchema = z.object({
  name: z.string(),
  shortName: z.string(),
  location: text,
  email: z.string().email(),
  phone: z.string().optional(),
  links: z.object({ github: z.string().url(), linkedin: z.string().url() }),
  cvPdf: z.object({ es: z.string().startsWith("/"), en: z.string().startsWith("/") }).optional(),
  photo: z.string().startsWith("/").optional(),
  headline: text,
  sectors: z.array(text),
  careerStart: yearMonth,
  availability: text,
  workModes: text,
  timezone: z.string(),
  coreStack: z.array(z.string()).min(1),
  roles: z.array(z.object({ title: text, evidence: text })).min(1),
  summary: text,
  metrics: z.array(z.object({ value: z.string(), label: text })),
  aiWorkflow: z.array(z.object({ title: text, body: text })),
  skills: z.array(z.object({ group: text, items: z.array(z.string()).min(1) })),
  projects: z.array(
    z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/),
      title: text,
      kind: z.enum(["professional", "personal"]),
      featured: z.boolean(),
      summary: text,
      challenge: text,
      outcome: text,
      role: text,
      tech: z.array(z.string()).min(1),
      repo: z.string().url().optional(),
      demo: z.string().url().optional(),
      image: z.string().startsWith("/").optional(),
      // Caso de estudio (solo destacados): flujo de arquitectura y decisiones, con datos verificables.
      architecture: z.array(text).optional(),
      decisions: z.array(text).optional()
    })
  ),
  experience: z.array(
    z.object({
      company: z.string(),
      context: text.optional(),
      role: text,
      start: yearMonth,
      end: yearMonth.nullable(),
      highlights: z.array(text),
      tech: z.array(z.string())
    })
  ),
  education: z.array(z.object({ title: text, institution: z.string(), period: z.string(), status: text })),
  certifications: z.array(
    z.object({ name: z.string(), issuer: z.string(), date: z.string(), credentialId: z.string() })
  ),
  training: z.array(
    z.object({
      id: z.string(),
      category: text,
      courses: z.array(
        z.object({ name: z.string(), issuer: z.string(), year: z.number().int(), hours: z.number().optional() })
      )
    })
  ),
  learning: z.array(text),
  languages: z.array(z.object({ name: text, level: text })),
  faq: z.array(z.object({ question: text, answer: text })).min(1)
});

export type Profile = z.infer<typeof profileSchema>;

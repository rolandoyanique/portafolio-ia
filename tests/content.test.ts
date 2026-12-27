import { describe, expect, it } from "vitest";
import { profile } from "../src/content/profile";
import { experienceByTech, formatDuration, formatYearMonth, monthsInPeriod, yearsSince } from "../src/lib/format";
import { profileToMarkdown } from "../src/lib/profile-text";

describe("profile", () => {
  it("tiene slugs de proyecto únicos", () => {
    const slugs = profile.projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("ordena la experiencia de la más reciente a la más antigua y sin fechas invertidas", () => {
    for (const job of profile.experience) {
      if (job.end) expect(job.end >= job.start).toBe(true);
    }
    const starts = profile.experience.map((job) => job.start);
    expect([...starts].sort().reverse()).toEqual(starts);
  });

  it("documenta arquitectura y decisiones en cada caso de estudio destacado", () => {
    for (const project of profile.projects.filter((p) => p.featured)) {
      expect(project.architecture?.length).toBeGreaterThan(1);
      expect(project.decisions?.length).toBeGreaterThan(0);
    }
  });

  it("agrupa los cursos con ids únicos e incluye la formación en IA", () => {
    const ids = profile.training.map((group) => group.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(profile.training.find((group) => group.id === "ai")?.courses.length).toBeGreaterThan(0);
  });

  it("cierra EsApp en diciembre de 2026", () => {
    expect(profile.experience.find((job) => job.company === "EsApp")?.end).toBe("2026-12");
  });

  it("usa el cargo oficial de Daza Software y su fecha de fin certificada", () => {
    const daza = profile.experience.find((job) => job.company.startsWith("Daza"));
    expect(daza?.role.es).toBe("Analista y Programador Senior");
    expect(daza?.end).toBe("2021-04");
  });
});

describe("format", () => {
  it("calcula años completos desde el inicio de carrera", () => {
    expect(yearsSince("2014-02", new Date(2026, 11, 24))).toBe(12);
    expect(yearsSince("2014-02", new Date(2027, 0, 31))).toBe(12);
    expect(yearsSince("2014-02", new Date(2027, 1, 1))).toBe(13);
  });

  it("formatea año-mes por idioma", () => {
    expect(formatYearMonth("2023-08", "en")).toBe("Aug 2023");
    expect(formatYearMonth("2023-08", "es")).toMatch(/ago.*2023/);
  });
});

describe("profileToMarkdown", () => {
  it("incluye experiencia, certificaciones y contacto en ambos idiomas", () => {
    for (const locale of ["es", "en"] as const) {
      const text = profileToMarkdown(profile, locale, new Date(2026, 11, 24));
      expect(text).toContain("# Rolando Yanique Céspedes");
      expect(text).toContain("102100473MYSQLIMPOCA");
      expect(text).toContain(profile.email);
      expect(text).toContain("12+");
      expect(text).toContain("Claude Code: Guía completa");
    }
  });
});

describe("/profile.json", () => {
  it("no publica el teléfono", async () => {
    const { GET } = await import("../src/pages/profile.json");
    const response = await GET({} as never);
    const body = await response.json();
    expect(body.phone).toBeUndefined();
    expect(body.name).toBe(profile.name);
  });
});

describe("/sitemap.xml", () => {
  it("incluye inicio, CV y cada caso en ambos idiomas, con hreflang", async () => {
    const { GET } = await import("../src/pages/sitemap.xml");
    const { caseProjects } = await import("../src/lib/case-paths");
    const response = await GET({ site: new URL("https://example.dev") } as never);
    const xml = await response.text();
    for (const path of ["/", "/en/", "/cv/", "/en/cv/", ...caseProjects.flatMap((p) => [`/proyectos/${p.slug}/`, `/en/projects/${p.slug}/`])]) {
      expect(xml).toContain(`<loc>https://example.dev${path}</loc>`);
    }
    expect(xml).toContain('hreflang="en"');
  });
});

describe("duraciones", () => {
  it("cuenta el mes de inicio y el de fin", () => {
    expect(monthsInPeriod("2014-02", "2021-04")).toBe(87);
    expect(formatDuration(87, "es")).toBe("7 años y 3 meses");
    expect(formatDuration(12, "en")).toBe("1 year");
  });

  it("no cuenta dos veces los meses solapados y une versiones", () => {
    const result = experienceByTech([
      { start: "2020-01", end: "2020-12", tech: ["Angular 14", "Vue.js"] },
      { start: "2020-07", end: "2021-06", tech: ["Angular", "Vue"] }
    ]);
    expect(result).toEqual([
      { tech: "Angular", months: 18 },
      { tech: "Vue", months: 18 }
    ]);
  });

  it("el perfil da los años de PHP de Daza", () => {
    const php = experienceByTech(profile.experience).find((item) => item.tech === "PHP");
    expect(php?.months).toBe(87);
  });
});

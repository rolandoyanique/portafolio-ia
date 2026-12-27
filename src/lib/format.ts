import type { Locale } from "../content/schema";

/** Años completos desde `start` (YYYY-MM) hasta `now`. */
export function yearsSince(start: string, now = new Date()): number {
  const [year, month] = start.split("-").map(Number);
  const months = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
  return Math.floor(months / 12);
}

/** "2023-08" -> "ago 2023" / "Aug 2023". */
export function formatYearMonth(value: string, locale: Locale): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" })
    .format(new Date(Date.UTC(year, month - 1, 1)));
}

/** Índice de mes absoluto de "YYYY-MM", para restar fechas. */
const monthIndex = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return year * 12 + month - 1;
};

/** Meses de un periodo, contando el mes de inicio y el de fin ("2014-02".."2021-04" = 87). */
export function monthsInPeriod(start: string, end: string | null, now = new Date()): number {
  const last = end ? monthIndex(end) : now.getFullYear() * 12 + now.getMonth();
  return Math.max(0, last - monthIndex(start) + 1);
}

/** 87 -> "7 años y 3 meses" / "7 years 3 months". */
export function formatDuration(months: number, locale: Locale): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const es = locale === "es";
  const y = years ? `${years} ${es ? (years === 1 ? "año" : "años") : years === 1 ? "year" : "years"}` : "";
  const m = rest ? `${rest} ${es ? (rest === 1 ? "mes" : "meses") : rest === 1 ? "month" : "months"}` : "";
  return [y, m].filter(Boolean).join(es ? " y " : " ") || (es ? "menos de 1 mes" : "under 1 month");
}

/**
 * Experiencia laboral por tecnología: une los periodos de los empleos que la listan
 * (sin contar dos veces los meses que se solapan). "Angular 14" y "Angular" cuentan juntos.
 */
export function experienceByTech(
  jobs: { start: string; end: string | null; tech: string[] }[],
  now = new Date()
): { tech: string; months: number }[] {
  const normalize = (tech: string) => tech.replace(/\.js$/i, "").replace(/\s+\d[\w.]*$/, "").trim();
  const months = new Map<string, Set<number>>();
  for (const job of jobs) {
    const first = monthIndex(job.start);
    const count = monthsInPeriod(job.start, job.end, now);
    for (const tech of new Set(job.tech.map(normalize))) {
      const set = months.get(tech) ?? new Set<number>();
      for (let i = 0; i < count; i++) set.add(first + i);
      months.set(tech, set);
    }
  }
  return [...months].map(([tech, set]) => ({ tech, months: set.size })).sort((a, b) => b.months - a.months);
}

import type { Database } from "./rate-limit";

/** Eventos que el navegador puede reportar; el resto se cuentan en el servidor. */
export const clientEvents = ["cv_download"] as const;
export type EventKind = (typeof clientEvents)[number] | "chat" | "job_match";

/** Suma 1 al contador del día (UTC). Un fallo aquí nunca debe romper la respuesta principal. */
export async function countEvent(db: Database, kind: EventKind, now = new Date()): Promise<void> {
  try {
    await db
      .prepare("INSERT INTO events (day, kind, count) VALUES (?, ?, 1) ON CONFLICT (day, kind) DO UPDATE SET count = count + 1")
      .bind(now.toISOString().slice(0, 10), kind)
      .run();
  } catch (error) {
    console.warn("countEvent:", (error as Error).message);
  }
}

/** Subconjunto de D1Database que usa el sitio; permite probar con un doble. */
export interface Database {
  prepare(sql: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      first<T = Record<string, unknown>>(): Promise<T | null>;
    };
  };
}

export type RateRule = { kind: string; windowMs: number; maxPerIp: number; maxGlobal?: number };

export const rules = {
  // El nivel gratuito de Gemini es pequeño: el tope global protege la cuota del día.
  chat: { kind: "chat", windowMs: 10 * 60_000, maxPerIp: 10, maxGlobal: 150 },
  contact: { kind: "contact", windowMs: 60 * 60_000, maxPerIp: 5 },
  // Cada comparación envía el perfil completo y una vacante larga: tope más bajo.
  match: { kind: "match", windowMs: 10 * 60_000, maxPerIp: 3, maxGlobal: 60 },
  // Evita inflar el contador de descargas desde una sola IP.
  event: { kind: "event", windowMs: 10 * 60_000, maxPerIp: 10 }
} satisfies Record<string, RateRule>;

const DAY_MS = 24 * 60 * 60_000;

export async function hashIp(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

/**
 * Registra el evento y devuelve false si supera el límite por IP o el global de 24 h.
 * Guarda solo el hash de la IP. Es un límite blando: dos peticiones simultáneas pueden pasar ambas.
 */
export async function allowRequest(db: Database, rule: RateRule, ipHash: string, now = Date.now()): Promise<boolean> {
  await db.prepare("DELETE FROM rate_events WHERE created_at < ?").bind(now - DAY_MS).run();

  const perIp = await db
    .prepare("SELECT COUNT(*) AS n FROM rate_events WHERE kind = ? AND ip_hash = ? AND created_at >= ?")
    .bind(rule.kind, ipHash, now - rule.windowMs)
    .first<{ n: number }>();
  if ((perIp?.n ?? 0) >= rule.maxPerIp) return false;

  if (rule.maxGlobal !== undefined) {
    const global = await db
      .prepare("SELECT COUNT(*) AS n FROM rate_events WHERE kind = ? AND created_at >= ?")
      .bind(rule.kind, now - DAY_MS)
      .first<{ n: number }>();
    if ((global?.n ?? 0) >= rule.maxGlobal) return false;
  }

  await db
    .prepare("INSERT INTO rate_events (kind, ip_hash, created_at) VALUES (?, ?, ?)")
    .bind(rule.kind, ipHash, now)
    .run();
  return true;
}

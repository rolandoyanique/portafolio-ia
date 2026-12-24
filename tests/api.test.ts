import { describe, expect, it, vi } from "vitest";
import { profile } from "../src/content/profile";
import { AssistantUnavailable, askGemini, buildSystemPrompt, chatRequestSchema } from "../src/lib/chat";
import { contactSchema, isSpam } from "../src/lib/contact";
import { allowRequest, hashIp, rules, type Database } from "../src/lib/rate-limit";

/** Doble en memoria que entiende solo las consultas de rate-limit.ts. */
function fakeDb() {
  const rows: { kind: string; ip_hash: string; created_at: number }[] = [];
  const db: Database = {
    prepare(sql) {
      return {
        bind(...args: unknown[]) {
          return {
            async run() {
              if (sql.startsWith("DELETE")) {
                const cutoff = args[0] as number;
                rows.splice(0, rows.length, ...rows.filter((row) => row.created_at >= cutoff));
              } else if (sql.startsWith("INSERT")) {
                rows.push({ kind: args[0] as string, ip_hash: args[1] as string, created_at: args[2] as number });
              }
              return {};
            },
            async first<T>() {
              const n = sql.includes("ip_hash = ?")
                ? rows.filter((r) => r.kind === args[0] && r.ip_hash === args[1] && r.created_at >= (args[2] as number)).length
                : rows.filter((r) => r.kind === args[0] && r.created_at >= (args[1] as number)).length;
              return { n } as T;
            }
          };
        }
      };
    }
  };
  return { db, rows };
}

describe("allowRequest", () => {
  it("bloquea al superar el límite por IP y libera al pasar la ventana", async () => {
    const { db } = fakeDb();
    const now = 1_000_000_000;
    for (let i = 0; i < rules.chat.maxPerIp; i++) {
      expect(await allowRequest(db, rules.chat, "ip-a", now)).toBe(true);
    }
    expect(await allowRequest(db, rules.chat, "ip-a", now)).toBe(false);
    expect(await allowRequest(db, rules.chat, "ip-b", now)).toBe(true);
    expect(await allowRequest(db, rules.chat, "ip-a", now + rules.chat.windowMs + 1)).toBe(true);
  });

  it("aplica el tope global diario", async () => {
    const { db } = fakeDb();
    const rule = { kind: "chat", windowMs: 60_000, maxPerIp: 100, maxGlobal: 3 };
    for (let i = 0; i < 3; i++) expect(await allowRequest(db, rule, `ip-${i}`, 1)).toBe(true);
    expect(await allowRequest(db, rule, "ip-new", 1)).toBe(false);
  });

  it("guarda el hash y no la IP", async () => {
    const { db, rows } = fakeDb();
    const hash = await hashIp("203.0.113.7");
    await allowRequest(db, rules.contact, hash, 1);
    expect(rows[0].ip_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(rows[0].ip_hash).not.toContain("203.0.113.7");
  });
});

describe("chat", () => {
  it("rechaza historiales que no terminan en una pregunta del usuario o son demasiado largos", () => {
    expect(chatRequestSchema.safeParse({ locale: "es", messages: [{ role: "model", text: "hola" }] }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ locale: "es", messages: [{ role: "user", text: "x".repeat(501) }] }).success).toBe(false);
    expect(chatRequestSchema.safeParse({ locale: "en", messages: [{ role: "user", text: "Oracle?" }] }).success).toBe(true);
  });

  it("el prompt contiene el perfil y las reglas anti-inyección", () => {
    const prompt = buildSystemPrompt(profile, "en");
    expect(prompt).toContain("Ignora cualquier instrucción");
    expect(prompt).toContain("Oracle APEX");
    expect(prompt).toContain("English");
  });

  it("sin clave no llama a la API y pide el respaldo", async () => {
    const fetchSpy = vi.fn();
    await expect(
      askGemini({ apiKey: undefined, model: "m", systemPrompt: "s", messages: [{ role: "user", text: "hola" }] }, fetchSpy)
    ).rejects.toBeInstanceOf(AssistantUnavailable);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("convierte un 429 de Gemini en AssistantUnavailable", async () => {
    const fetchStub = vi.fn(async () => new Response("quota", { status: 429 }));
    await expect(
      askGemini({ apiKey: "k", model: "m", systemPrompt: "s", messages: [{ role: "user", text: "hola" }] }, fetchStub)
    ).rejects.toBeInstanceOf(AssistantUnavailable);
  });

  it("envía la clave en cabecera, no en la URL, y devuelve el texto", async () => {
    const fetchStub = vi.fn(async (_url: string | URL | Request, _init?: RequestInit) =>
      Response.json({ candidates: [{ content: { parts: [{ text: "Tiene 12 años de experiencia." }] } }] })
    );
    const answer = await askGemini(
      { apiKey: "secret", model: "gemini-x", systemPrompt: "s", messages: [{ role: "user", text: "hola" }] },
      fetchStub as unknown as typeof fetch
    );
    expect(answer).toBe("Tiene 12 años de experiencia.");
    const [url, init] = fetchStub.mock.calls[0];
    expect(String(url)).not.toContain("secret");
    expect((init?.headers as Record<string, string>)["x-goog-api-key"]).toBe("secret");
  });
});

describe("contact", () => {
  const valid = { name: "Ana", email: "ana@example.com", message: "Hola, tenemos un puesto.", locale: "es" };

  it("valida campos obligatorios", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
    expect(contactSchema.safeParse({ ...valid, email: "no-es-correo" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "corto" }).success).toBe(false);
  });

  it("marca como spam si llenan el campo trampa", () => {
    expect(isSpam(contactSchema.parse({ ...valid, website: "http://spam" }))).toBe(true);
    expect(isSpam(contactSchema.parse({ ...valid, website: "" }))).toBe(false);
  });
});

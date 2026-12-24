import { z } from "astro/zod";
import { locales } from "../content/schema";
import type { Database } from "./rate-limit";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(2000),
  locale: z.enum(locales),
  // Campo trampa: invisible para personas; los bots lo llenan. Ver isSpam.
  website: z.string().max(500).optional()
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Un bot que llena el campo trampa recibe un "ok" para que no reintente, pero no se guarda nada. */
export function isSpam(input: ContactInput): boolean {
  return Boolean(input.website);
}

export async function saveContact(db: Database, input: ContactInput): Promise<void> {
  await db
    .prepare("INSERT INTO contact_messages (id, name, email, message, locale) VALUES (?, ?, ?, ?, ?)")
    .bind(crypto.randomUUID(), input.name, input.email, input.message, input.locale)
    .run();
}

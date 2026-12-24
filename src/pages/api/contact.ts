import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { contactSchema, isSpam, saveContact } from "../../lib/contact";
import { allowRequest, hashIp, rules } from "../../lib/rate-limit";

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);
  if (isSpam(parsed.data)) return json({ ok: true });

  const ip = request.headers.get("cf-connecting-ip") ?? clientAddress;
  if (!(await allowRequest(env.DB, rules.contact, await hashIp(ip)))) {
    return json({ error: "rate_limited" }, 429);
  }

  await saveContact(env.DB, parsed.data);
  return json({ ok: true });
};

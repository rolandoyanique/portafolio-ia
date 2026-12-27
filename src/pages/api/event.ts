import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { z } from "astro/zod";
import { clientEvents, countEvent } from "../../lib/events";
import { allowRequest, hashIp, rules } from "../../lib/rate-limit";

export const prerender = false;

const eventSchema = z.object({ kind: z.enum(clientEvents) });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const parsed = eventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const ip = request.headers.get("cf-connecting-ip") ?? clientAddress;
  if (await allowRequest(env.DB, rules.event, await hashIp(ip))) await countEvent(env.DB, parsed.data.kind);
  return new Response(null, { status: 204 });
};

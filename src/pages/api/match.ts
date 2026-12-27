import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { profile } from "../../content/profile";
import { AssistantUnavailable, askGemini } from "../../lib/chat";
import { buildMatchPrompt, matchRequestSchema, matchResponseSchema, matchResultSchema } from "../../lib/match";
import { allowRequest, hashIp, rules } from "../../lib/rate-limit";
import { countEvent } from "../../lib/events";

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const parsed = matchRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);

  const ip = request.headers.get("cf-connecting-ip") ?? clientAddress;
  if (!(await allowRequest(env.DB, rules.match, await hashIp(ip)))) {
    return json({ fallback: true, reason: "rate_limited" }, 429);
  }

  try {
    const raw = await askGemini({
      apiKey: env.GEMINI_API_KEY,
      model: env.GEMINI_MODEL,
      systemPrompt: buildMatchPrompt(profile, parsed.data.locale),
      messages: [{ role: "user", text: parsed.data.jobDescription }],
      responseSchema: matchResponseSchema
    });
    const result = matchResultSchema.safeParse(JSON.parse(raw));
    if (!result.success) throw new AssistantUnavailable("respuesta de comparación inválida");
    await countEvent(env.DB, "job_match");
    return json(result.data);
  } catch (error) {
    if (error instanceof AssistantUnavailable || error instanceof SyntaxError) {
      console.warn("match fallback:", (error as Error).message);
      return json({ fallback: true, reason: "unavailable" }, 503);
    }
    throw error;
  }
};

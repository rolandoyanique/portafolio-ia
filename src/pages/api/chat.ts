import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { profile } from "../../content/profile";
import { AssistantUnavailable, askGemini, buildSystemPrompt, chatRequestSchema } from "../../lib/chat";
import { countEvent } from "../../lib/events";
import { allowRequest, hashIp, rules } from "../../lib/rate-limit";

export const prerender = false;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const parsed = chatRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: "invalid_request" }, 400);

  const ip = request.headers.get("cf-connecting-ip") ?? clientAddress;
  if (!(await allowRequest(env.DB, rules.chat, await hashIp(ip)))) {
    return json({ fallback: true, reason: "rate_limited" }, 429);
  }

  try {
    const answer = await askGemini({
      apiKey: env.GEMINI_API_KEY,
      model: env.GEMINI_MODEL,
      systemPrompt: buildSystemPrompt(profile, parsed.data.locale),
      messages: parsed.data.messages
    });
    await countEvent(env.DB, "chat");
    return json({ answer });
  } catch (error) {
    if (error instanceof AssistantUnavailable) {
      console.warn("chat fallback:", error.message);
      return json({ fallback: true, reason: "unavailable" }, 503);
    }
    throw error;
  }
};

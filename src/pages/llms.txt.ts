import type { APIRoute } from "astro";
import { profile } from "../content/profile";
import { profileToMarkdown } from "../lib/profile-text";

// Resumen del perfil para agentes y buscadores con IA (https://llmstxt.org).
export const GET: APIRoute = ({ site }) => {
  const body = [
    profileToMarkdown(profile, "es"),
    "",
    "## Enlaces",
    `- [Perfil en JSON](${new URL("/profile.json", site)})`,
    `- [English version](${new URL("/llms-en.txt", site)})`
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
};

import type { APIRoute } from "astro";
import { profile } from "../content/profile";
import { profileToMarkdown } from "../lib/profile-text";

export const GET: APIRoute = () =>
  new Response(profileToMarkdown(profile, "en"), { headers: { "content-type": "text/markdown; charset=utf-8" } });

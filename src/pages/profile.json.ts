import type { APIRoute } from "astro";
import { profile } from "../content/profile";

// Perfil estructurado para integraciones y agentes.
export const GET: APIRoute = () =>
  new Response(JSON.stringify(profile, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });

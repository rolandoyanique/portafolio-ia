import type { APIRoute } from "astro";
import { profile } from "../content/profile";

// Perfil estructurado para integraciones y agentes.
// El teléfono solo se publica en el CV, no en este endpoint legible por máquinas.
const { phone: _phone, ...publicProfile } = profile;

export const GET: APIRoute = () =>
  new Response(JSON.stringify(publicProfile, null, 2), { headers: { "content-type": "application/json; charset=utf-8" } });

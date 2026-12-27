import type { APIRoute } from "astro";
import { ogKeys } from "../../lib/og";

// Lista de claves para scripts/og-images.mjs.
export const GET: APIRoute = () => new Response(JSON.stringify(ogKeys), { headers: { "content-type": "application/json" } });

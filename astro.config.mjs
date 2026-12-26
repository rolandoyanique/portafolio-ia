// @ts-check
import cloudflare from "@astrojs/cloudflare";
import { defineConfig } from "astro/config";

export default defineConfig({
  // URL pública: se usa en canonical, hreflang, JSON-LD y llms.txt. Cámbiala al tener dominio propio.
  site: process.env.SITE_URL ?? "https://rolando-yanique-portfolio.rolandoyanique.workers.dev",
  // Sin imágenes dinámicas ni sesiones: evita que el adaptador cree bindings de Images y KV.
  adapter: cloudflare({ imageService: "passthrough" }),
  session: false,
  i18n: {
    locales: ["es", "en"],
    defaultLocale: "es",
    routing: { prefixDefaultLocale: false }
  }
});

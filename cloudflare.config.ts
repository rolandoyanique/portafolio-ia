import { bindings, defineConfig } from "cf/config";

// Base D1 de producción (creada con `npx cf d1 create --name portfolio`).
const D1_DATABASE_ID = "68e27c5a-02e4-41cc-b798-64ff38f04b8a";

export default defineConfig(() => ({
  worker: {
    name: "rolando-yanique-portfolio",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    env: {
      // Mensajes de contacto y límites de uso. Migraciones en ./migrations.
      DB: bindings.d1({ id: D1_DATABASE_ID, name: "portfolio" }),
      // Clave gratuita de Google AI Studio: `cf secret put GEMINI_API_KEY` (o .dev.vars en local).
      GEMINI_API_KEY: bindings.secret(),
      // Modelo con nivel gratuito; cámbialo aquí si Google lo retira o cambia la cuota.
      GEMINI_MODEL: bindings.text("gemini-flash-lite-latest")
    }
  }
}));

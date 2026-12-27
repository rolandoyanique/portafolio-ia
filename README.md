# Portafolio · Rolando Yanique Céspedes

Portafolio personal en Astro, desplegado en Cloudflare Workers. Es estático salvo dos endpoints:

- `/api/chat`: "Pregúntale a mi CV", un asistente con Gemini (nivel gratuito).
- `/api/contact`: formulario de contacto, guardado en Cloudflare D1.

También publica `/llms.txt`, `/llms-en.txt` y `/profile.json` para buscadores y agentes de IA, y JSON-LD `Person` para SEO.

## Requisitos

- Node.js 22.23.4 o superior (Astro 7 y el CLI `cf` no funcionan con versiones anteriores).
- Cuenta gratuita de Cloudflare (solo para desplegar).
- Clave gratuita de Gemini en <https://aistudio.google.com/apikey> (opcional en local).

## Desarrollo local

```powershell
npm install
Copy-Item .dev.vars.example .dev.vars      # pega tu GEMINI_API_KEY (opcional)
npm run db:migrate:local -- 68e27c5a-02e4-41cc-b798-64ff38f04b8a
npm run dev                                 # http://localhost:4321
```

El ID que se pasa a `db:migrate:local` debe ser el mismo que `D1_DATABASE_ID` en `cloudflare.config.ts`.
Sin clave de Gemini, el chat muestra las preguntas frecuentes en lugar de responder.

```powershell
npm test         # pruebas (Vitest)
npm run check    # tipos (astro check)
npm run build
```

## Editar el contenido

Todo el contenido está en un solo archivo, `src/content/profile.ts`, en español e inglés.
Lo usan la página, el chat, el CV (`/cv/` y `/en/cv/`), los casos de estudio, `llms.txt` y
`profile.json`. El esquema en `src/content/schema.ts` valida los datos: un dato mal formado
rompe el build en vez de publicarse.

- **CV en PDF:** se genera desde la página `/cv/`. Con `npm run dev` corriendo, ejecuta
  `npm run cv:pdf`: imprime `/cv/` y `/en/cv/` con Edge o Chrome en `public/cv/`.
  Vuelve a generarlo cada vez que cambies `profile.ts`.
- **Casos de estudio:** un proyecto con `architecture` (y opcionalmente `decisions`) tiene
  su página en `/proyectos/<slug>/` y `/en/projects/<slug>/`.
- **Foto:** cópiala a `public/images/` y agrega `photo`. La página de inicio usa además
  `rolando-yanique-320.webp` y `-640.webp`; regenéralas con `sharp` si cambias la foto.
- **Vista previa al compartir (LinkedIn, WhatsApp):** una imagen 1200×630 por idioma para el inicio
  y cada caso de estudio, en `public/images/og/`. Salen de la plantilla `src/pages/og/[key].astro`;
  si cambias títulos o resultados, regenéralas con `npm run og:images` (con el sitio corriendo).
- **Comparador de vacantes:** `/api/match` (Gemini con salida JSON validada, 3 por IP cada 10 min
  y 60 al día en total).
- **Estadísticas de uso:** descargas del CV, preguntas al chat y comparaciones por día, sin datos
  del visitante. Consúltalas con `npm run stats`. Las visitas están en Cloudflare Web Analytics.
- **Capturas de proyectos:** cópialas a `public/images/` y agrega `image` en cada proyecto.
- **Textos de la interfaz:** están en `src/i18n/ui.ts`.

## Primer despliegue en Cloudflare

```powershell
npx cf auth login
npx cf d1 create --name portfolio            # copia el UUID que devuelve
# pega el UUID en D1_DATABASE_ID dentro de cloudflare.config.ts
npm run db:migrate:remote -- <UUID>
# pon tu clave en .dev.vars; el primer deploy la sube como secreto
npm run deploy -- --secrets-file .dev.vars   # siguientes veces: npm run deploy
```

Publicado en <https://rolando-yanique-portfolio.rolandoyanique.workers.dev>. Si cambias de dominio, define `SITE_URL` (o cambia `site` en `astro.config.mjs`) para que el
canonical, el hreflang y `llms.txt` apunten bien.

## Ver los mensajes de contacto

```powershell
npx cf d1 raw <UUID> --sql "SELECT created_at, name, email, message FROM contact_messages ORDER BY created_at DESC"
```

## Límites del chat

- 10 preguntas por IP cada 10 minutos y 150 por día en total (`src/lib/rate-limit.ts`).
- El nivel gratuito de Gemini cambia sin aviso. Si el modelo deja de ser gratuito, cambia
  `GEMINI_MODEL` en `cloudflare.config.ts`. Revisa los límites vigentes en Google AI Studio.
- En el nivel gratuito, Google puede usar las conversaciones para mejorar sus modelos. El
  asistente solo recibe el contenido público de `profile.ts`.

## Estructura

```text
src/content/     perfil (fuente única) y esquema Zod
src/components/  Home, Chat y ContactForm
src/lib/         chat (Gemini), contacto, límites de uso, formato, perfil en Markdown
src/pages/       es (/), en (/en/), api/, llms.txt, profile.json
migrations/      esquema D1
tests/           pruebas de contenido y API
```

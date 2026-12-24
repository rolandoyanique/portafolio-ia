# Rolando Prime Portfolio

Portfolio Full Stack de Rolando Yanique Cespedes, inspirado visualmente en Rick y Morty. El frontend usa React y Vite; la API usa Fastify y puede persistir contenido y mensajes de contacto en PostgreSQL.

## Requisitos

- Node.js 22 o superior
- npm 10 o superior
- Docker Desktop para ejecutar PostgreSQL localmente

## Inicio rápido

```powershell
npm install
docker compose up -d postgres
Copy-Item apps\api\.env.example apps\api\.env
npm run db:migrate --workspace=@portfolio/api
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:3000`
- Health check: `http://localhost:3000/health`
- PostgreSQL: `127.0.0.1:5433` (se usa `5433` para no interferir con instalaciones locales existentes)

Si `DATABASE_URL` no está configurada, la API inicia con contenido estático y guarda los mensajes solo en memoria. Es útil para diseñar el frontend, pero no persiste contactos.

## Comandos

```powershell
npm run dev
npm run build
npm run test
npm run db:migrate --workspace=@portfolio/api
```

## Arquitectura

```text
apps/web  React, Vite y TypeScript
apps/api  Fastify, TypeScript y Clean Architecture
  domain          entidades y contratos
  application     casos de uso
  infrastructure  PostgreSQL, repositorios y datos semilla
  presentation    rutas y validación HTTP
```

La tabla `portfolio_content` contiene el documento público del portfolio. `contact_messages` registra los mensajes recibidos. Al iniciar por primera vez con PostgreSQL, la API carga el contenido semilla derivado del CV.

## Contenido Pendiente

Los cuatro proyectos del sitio están marcados como `CONCEPTO`. Reemplázalos cuando existan capturas, enlaces y descripciones públicas de proyectos reales.

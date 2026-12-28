import { profileSchema } from "./schema";

// Fuente única del contenido del sitio, del chat y de llms.txt.
// Datos tomados de Perfil_Profesional_Rolando_Yanique.md (actualizado 2026-12-11).
// EsApp: contrato presencial finalizado el 2026-12-01; mención pública del BNB confirmada por Rolando.
// parse() valida en build: un dato mal formado rompe el build en vez de publicarse.
export const profile = profileSchema.parse({
  name: "Rolando Yanique Céspedes",
  shortName: "Rolando Yanique",
  location: { es: "La Paz / El Alto, Bolivia", en: "La Paz / El Alto, Bolivia" },
  email: "rolandoyanique@gmail.com",
  phone: "+591 73008443",
  links: {
    github: "https://github.com/rolandoyanique",
    linkedin: "https://www.linkedin.com/in/rolandoyanique/"
  },
  careerStart: "2014-02",
  availability: { es: "Disponible de inmediato", en: "Available immediately" },
  // Modalidad confirmada por Rolando el 2026-12-27.
  workModes: { es: "Remoto o presencial (La Paz / El Alto); ambas modalidades", en: "Remote or on-site (La Paz / El Alto); either works" },
  timezone: "UTC-4",
  coreStack: ["Angular", "Spring Boot", "Oracle / PL/SQL", "PostgreSQL", ".NET / SQL Server", "Vue / Nuxt"],
  photo: "/images/rolando-yanique.jpg",
  cvPdf: { es: "/cv/rolando-yanique-cv-es.pdf", en: "/cv/rolando-yanique-cv-en.pdf" },
  headline: {
    es: "Construyo sistemas bancarios y de datos confiables, y los entrego más rápido con IA.",
    en: "I build reliable banking and data systems, and ship them faster with AI."
  },
  sectors: [
    { es: "Banca", en: "Banking" },
    { es: "Bolsa de valores", en: "Securities" },
    { es: "Fideicomisos", en: "Trust funds" },
    { es: "Gobierno", en: "Government" }
  ],
  roles: [
    {
      title: { es: "Full Stack Engineer · Desarrollo potenciado con IA", en: "Full Stack Engineer · AI-Augmented Development" },
      evidence: {
        es: "Angular, Vue/Nuxt, Spring Boot y .NET en banca y gobierno; desarrollo con agentes (Claude Code).",
        en: "Angular, Vue/Nuxt, Spring Boot and .NET in banking and government; agent-assisted development (Claude Code)."
      }
    },
    {
      title: { es: "Data & Database Engineer", en: "Data & Database Engineer" },
      evidence: {
        es: "Oracle 9i–19c, APEX, PostgreSQL 9–16, SQL Server y MySQL (Oracle Certified Associate).",
        en: "Oracle 9i–19c, APEX, PostgreSQL 9–16, SQL Server and MySQL (Oracle Certified Associate)."
      }
    },
    {
      title: { es: "Integración de IA en aplicaciones", en: "AI Integration in Applications" },
      evidence: {
        es: "Asistente con LLM integrado en este portafolio; certificación OCI AI Foundations.",
        en: "LLM assistant built into this portfolio; OCI AI Foundations certification."
      }
    }
  ],
  summary: {
    es: "Construyo software para entornos donde un error cuesta caro: banca, bolsa, fideicomisos y gobierno. Trabajo de punta a punta, desde el modelo de datos hasta la interfaz, y uso agentes de IA para entregar más rápido sin bajar el estándar de revisión.",
    en: "I build software where mistakes are expensive: banking, securities, trust funds and government. I work end to end, from the data model to the interface, and I use AI agents to ship faster without lowering the review bar."
  },
  metrics: [
    { value: "30%", label: { es: "menos tiempo de carga en módulos bancarios (BDP)", en: "faster load times in banking modules (BDP)" } },
    { value: "40%", label: { es: "más rápidos los reportes estadísticos (Migración)", en: "faster statistical reports (Immigration)" } },
    { value: "2", label: { es: "certificaciones Oracle (2025)", en: "Oracle certifications (2025)" } }
  ],
  aiWorkflow: [
    {
      title: { es: "Especificar antes de generar", en: "Specify before generating" },
      body: {
        es: "Defino el comportamiento, los invariantes y las pruebas antes de pedirle código a un agente.",
        en: "I define behavior, invariants and tests before asking an agent for code."
      }
    },
    {
      title: { es: "Agentes en el ciclo completo", en: "Agents across the whole cycle" },
      body: {
        es: "Uso Claude Code y OpenCode para explorar código heredado, migrar, refactorizar y escribir pruebas.",
        en: "I use Claude Code and OpenCode to explore legacy code, migrate, refactor and write tests."
      }
    },
    {
      title: { es: "Revisión humana obligatoria", en: "Mandatory human review" },
      body: {
        es: "Todo cambio generado pasa por revisión, pruebas y CI. La IA acelera; la responsabilidad sigue siendo mía.",
        en: "Every generated change goes through review, tests and CI. AI speeds things up; the accountability stays mine."
      }
    }
  ],
  skills: [
    { group: { es: "Frontend", en: "Frontend" }, items: ["Angular", "Vue 3 / Nuxt 4", "React", "TypeScript", "PrimeVue", "Angular Material", "SCSS"] },
    { group: { es: "Backend", en: "Backend" }, items: ["Java / Spring Boot", ".NET / C#", "Node.js", "Python / FastAPI", "PHP", "APIs REST"] },
    { group: { es: "Datos", en: "Data" }, items: ["Oracle 19c / PL/SQL", "Oracle APEX", "PostgreSQL / PL/pgSQL", "SQL Server", "MySQL", "MongoDB", "JasperReports"] },
    { group: { es: "IA", en: "AI" }, items: ["Claude Code", "OpenCode", "Ingeniería de prompts", "Gemini API", "OCI AI"] },
    { group: { es: "DevOps", en: "DevOps" }, items: ["Docker", "Jenkins", "CI/CD", "Git / GitHub", "Cloudflare", "Kubernetes (básico)", "SCRUM"] },
    { group: { es: "Móvil", en: "Mobile" }, items: ["Kotlin", "Jetpack Compose", "Flutter"] },
    { group: { es: "Seguridad y sistemas", en: "Security and systems" }, items: ["Hacking ético", "NIST CSF", "Linux", "Redes IP", "Virtualización"] }
  ],
  projects: [
    {
      slug: "fideicomiso-bdp",
      title: { es: "Sistema de Fideicomiso", en: "Trust Fund System" },
      kind: "professional",
      featured: true,
      summary: {
        es: "Sistema de fideicomisos del Banco de Desarrollo Productivo, con alta disponibilidad.",
        en: "Trust fund management system for Banco de Desarrollo Productivo, built for high availability."
      },
      challenge: {
        es: "Operaciones financieras críticas que no pueden detenerse ni perder datos.",
        en: "Critical financial operations that cannot stop or lose data."
      },
      outcome: {
        es: "Modelado e implementado en Oracle APEX 19c con servidores espejo y balance de carga.",
        en: "Modeled and built on Oracle APEX 19c with mirrored servers and load balancing."
      },
      role: { es: "Modelado de datos, desarrollo y DBA", en: "Data modeling, development and DBA" },
      tech: ["Oracle 19c", "Oracle APEX 19c", "PL/SQL"],
      architecture: [
        { es: "Usuarios internos del banco", en: "Internal bank users" },
        { es: "Balanceador de carga", en: "Load balancer" },
        { es: "Oracle APEX 19c en servidores espejo", en: "Oracle APEX 19c on mirrored servers" },
        { es: "Oracle Database 19c", en: "Oracle Database 19c" }
      ],
      decisions: [
        { es: "Servidores espejo con balance de carga: la caída de un nodo no detiene la operación.", en: "Mirrored servers behind a load balancer: losing one node does not stop operations." },
        { es: "Modelo de datos diseñado primero, antes de las pantallas, para proteger la integridad financiera.", en: "Data model designed first, before the screens, to protect financial integrity." },
        { es: "Oracle APEX sobre la misma base para entregar pantallas transaccionales con menos capas.", en: "Oracle APEX on the same database to deliver transactional screens with fewer layers." }
      ]
    },
    {
      slug: "reportes-migracion",
      title: { es: "Reportes estadísticos migratorios", en: "Immigration Statistics Reporting" },
      kind: "professional",
      featured: true,
      summary: {
        es: "Bases de datos y reportes de la Dirección General de Migración.",
        en: "Databases and reporting for Bolivia's General Directorate of Immigration."
      },
      challenge: {
        es: "Reportes lentos sobre grandes volúmenes en PostgreSQL 9–12 y Oracle.",
        en: "Slow reports over large volumes on PostgreSQL 9–12 and Oracle."
      },
      outcome: {
        es: "Consultas optimizadas: reportes 40% más rápidos, con respaldos y recuperación definidos.",
        en: "Optimized queries: reports 40% faster, with defined backup and recovery."
      },
      role: { es: "Encargado de base de datos", en: "Database lead" },
      tech: ["PostgreSQL", "Oracle", "PL/pgSQL", "Python", "Vue.js"],
      architecture: [
        { es: "Apps web y de escritorio (Vue, Python, Flutter)", en: "Web and desktop apps (Vue, Python, Flutter)" },
        { es: "PostgreSQL 9–12 y Oracle", en: "PostgreSQL 9–12 and Oracle" },
        { es: "Consultas optimizadas y scripts PL/pgSQL", en: "Tuned queries and PL/pgSQL scripts" },
        { es: "Reportes estadísticos", en: "Statistical reports" }
      ],
      decisions: [
        { es: "Optimizar las consultas de reportes en la base, donde estaba el cuello de botella: 40% más rápidos.", en: "Tune report queries in the database, where the bottleneck was: 40% faster." },
        { es: "Estrategia de respaldo y recuperación para garantizar la continuidad operativa.", en: "Backup and recovery strategy to guarantee business continuity." },
        { es: "Roles y permisos por esquema, y tareas repetitivas automatizadas con SQL y PL/pgSQL.", en: "Per-schema roles and permissions, with repetitive tasks automated in SQL and PL/pgSQL." }
      ]
    },
    {
      slug: "modulos-bancarios-bdp",
      title: { es: "Módulos bancarios internos", en: "Internal Banking Modules" },
      kind: "professional",
      featured: true,
      summary: {
        es: "Aplicaciones internas del BDP con Angular y Spring Boot.",
        en: "Internal BDP applications built with Angular and Spring Boot."
      },
      challenge: {
        es: "Módulos pesados que tardaban en cargar para los usuarios internos.",
        en: "Heavy modules that loaded slowly for internal users."
      },
      outcome: {
        es: "Lazy loading y optimización de backend y SQL: 30% menos tiempo de carga.",
        en: "Lazy loading plus backend and SQL tuning: 30% faster load times."
      },
      role: { es: "Full Stack y DBA (PostgreSQL 16)", en: "Full stack and DBA (PostgreSQL 16)" },
      tech: ["Angular 14", "TypeScript", "Spring Boot", "Java 11", "PostgreSQL 16", "Jenkins"],
      architecture: [
        { es: "Angular 14 con lazy loading", en: "Angular 14 with lazy loading" },
        { es: "API Spring Boot (Java 11)", en: "Spring Boot API (Java 11)" },
        { es: "PostgreSQL 16 y Oracle 19c", en: "PostgreSQL 16 and Oracle 19c" },
        { es: "CI/CD con Docker y Jenkins", en: "CI/CD with Docker and Jenkins" }
      ],
      decisions: [
        { es: "Carga diferida de módulos en Angular para reducir el peso inicial.", en: "Lazy-loaded Angular modules to cut the initial payload." },
        { es: "Optimización de consultas SQL y procesos backend junto con el frontend: 30% menos tiempo de carga.", en: "SQL and backend tuning alongside the frontend: 30% faster load times." },
        { es: "Entregas en sprints SCRUM con integración continua.", en: "Delivered in SCRUM sprints with continuous integration." }
      ]
    },
    {
      // Repositorio privado (gráficos de Microsoft); se muestra la demo publicada.
      slug: "simulador-windows",
      title: { es: "Máquina del tiempo de Windows", en: "Windows Time Machine" },
      kind: "personal",
      featured: true,
      image: "/images/projects/simulador-windows.webp",
      summary: {
        es: "Simulador web que recorre 30 años de Windows: instala, usa y repara 17 versiones, de 3.11 a Server 2025, desde la BIOS hasta el escritorio. Proyecto educativo independiente, sin relación con Microsoft.",
        en: "Web simulator spanning 30 years of Windows: install, use and repair 17 versions, from 3.11 to Server 2025, from the BIOS to the desktop. Independent educational project, not affiliated with Microsoft."
      },
      challenge: {
        es: "Reproducir 30 años de instaladores, particiones y arranques en el navegador, sin servidor y sin tocar el equipo real.",
        en: "Reproduce 30 years of installers, partitioning and boot flows in the browser, with no server and without touching the real machine."
      },
      outcome: {
        es: "17 sistemas instalables y usables, prácticas y averías que se comprueban solas, modo aula y uso sin conexión; 494 pruebas automáticas.",
        en: "17 installable, usable systems, self-checking exercises and faults, a classroom mode and offline use; 494 automated tests."
      },
      role: { es: "Diseño y desarrollo", en: "Design and development" },
      tech: ["React 19", "TypeScript", "Vite", "Service Worker (PWA)", "Cloudflare Workers"],
      architecture: [
        { es: "Portada en línea de tiempo: cinco épocas, qué cambió en cada una y búsqueda", en: "Timeline home: five eras, what changed in each, and search" },
        { es: "Máquina de estados del PC: firmware, arranque, instalación y escritorio", en: "PC state machine: firmware, boot, setup and desktop" },
        { es: "Modelo de discos: MBR, GPT y EFI; FAT16, FAT32 y NTFS; letras de unidad", en: "Disk model: MBR, GPT and EFI; FAT16, FAT32 and NTFS; drive letters" },
        { es: "Consola MS-DOS/CMD y PowerShell; red, dominio y DHCP simulados", en: "MS-DOS/CMD console and PowerShell; simulated network, domain and DHCP" },
        { es: "Prácticas y averías con su condición de resolución; modo profesor", en: "Exercises and faults with their completion check; teacher mode" },
        { es: "Sitio estático en Cloudflare con service worker para uso sin conexión", en: "Static site on Cloudflare with a service worker for offline use" }
      ],
      decisions: [
        { es: "La lógica vive en módulos TypeScript separados de la interfaz, así se prueba sin navegador.", en: "Logic lives in TypeScript modules separate from the UI, so it is tested without a browser." },
        { es: "Sin servidor: el progreso se guarda en el navegador y el aula usa archivos descargables; costo cero.", en: "No server: progress stays in the browser and the classroom uses downloadable files; zero cost." },
        { es: "Agregar un sistema con un instalador existente es una entrada de datos, no código nuevo.", en: "Adding a system that reuses an existing installer is a data entry, not new code." },
        { es: "La línea de tiempo acompaña, no obliga: buscador y acceso directo a cada sistema, y sin animación si el usuario reduce el movimiento.", en: "The timeline guides without forcing: search and direct access to each system, and no animation when the user prefers reduced motion." },
        { es: "El service worker se genera en el build con la huella de cada archivo, para funcionar sin conexión.", en: "The service worker is generated at build time with each file's fingerprint, for offline use." }
      ],
      demo: "https://simulador-windows.rolandoyanique.workers.dev"
    },
    {
      slug: "portafolio-ia",
      title: { es: "Este portafolio con asistente IA", en: "This Portfolio with an AI Assistant" },
      kind: "personal",
      featured: true,
      summary: {
        es: "Sitio estático con un asistente que responde sobre mi perfil usando un LLM.",
        en: "Static site with an assistant that answers questions about my profile using an LLM."
      },
      challenge: {
        es: "Integrar un LLM gratis, seguro y con costo controlado, sin exponer claves.",
        en: "Integrate an LLM for free, safely and with controlled cost, without exposing keys."
      },
      outcome: {
        es: "Astro en Cloudflare, Gemini en el servidor, límites por IP y diario en D1, y respaldo con FAQ.",
        en: "Astro on Cloudflare, Gemini server-side, per-IP and daily limits in D1, and an FAQ fallback."
      },
      role: { es: "Diseño, desarrollo y despliegue", en: "Design, development and deployment" },
      tech: ["Astro", "TypeScript", "Cloudflare Workers", "D1", "Gemini API"],
      architecture: [
        { es: "Páginas estáticas Astro (ES/EN)", en: "Static Astro pages (ES/EN)" },
        { es: "Cloudflare Worker: /api/chat y /api/contact", en: "Cloudflare Worker: /api/chat and /api/contact" },
        { es: "D1: mensajes y límites por IP", en: "D1: messages and per-IP limits" },
        { es: "Gemini API con el perfil como contexto", en: "Gemini API with the profile as context" }
      ],
      decisions: [
        { es: "La clave del LLM vive solo en el servidor; el navegador nunca la ve.", en: "The LLM key lives only on the server; the browser never sees it." },
        { es: "Límites por IP y diarios en D1 para mantener el costo en cero, con FAQ de respaldo.", en: "Per-IP and daily limits in D1 keep the cost at zero, with an FAQ fallback." },
        { es: "Un solo archivo de contenido alimenta el sitio, el chat, el CV y llms.txt.", en: "One content file feeds the site, the chat, the CV and llms.txt." },
        { es: "Desarrollado con Claude Code: especificación, pruebas y revisión humana en cada cambio.", en: "Built with Claude Code: spec, tests and human review on every change." }
      ],
      repo: "https://github.com/rolandoyanique/portafolio-ia"
    },
    {
      slug: "indriver-clone",
      title: { es: "App de transporte (InDriverClone)", en: "Ride-Hailing App (InDriverClone)" },
      kind: "personal",
      featured: false,
      summary: {
        es: "App Android de viajes con su API propia.",
        en: "Android ride-hailing app with its own API."
      },
      challenge: {
        es: "Construir móvil y backend con autenticación segura y arquitectura limpia.",
        en: "Build mobile and backend with secure authentication and clean architecture."
      },
      outcome: {
        es: "Jetpack Compose con Hilt y Clean Architecture; API Spring Boot con JWT y MySQL.",
        en: "Jetpack Compose with Hilt and Clean Architecture; Spring Boot API with JWT and MySQL."
      },
      role: { es: "Proyecto personal", en: "Personal project" },
      tech: ["Kotlin", "Jetpack Compose", "Hilt", "Spring Boot", "JWT", "MySQL"],
      repo: "https://github.com/rolandoyanique/InDriverClone"
    },
    {
      slug: "transfer-simulator",
      title: { es: "Simulador de transferencias", en: "Bank Transfer Simulator" },
      kind: "personal",
      featured: false,
      summary: {
        es: "Simulador de transferencias bancarias con historial, gráficos e i18n.",
        en: "Bank transfer simulator with history, charts and i18n."
      },
      challenge: {
        es: "Reproducir validaciones bancarias reales en el frontend.",
        en: "Reproduce real banking validations in the frontend."
      },
      outcome: {
        es: "Validación, historial filtrable, gráficos, cifrado e idiomas ES/EN.",
        en: "Validation, filterable history, charts, encryption and ES/EN languages."
      },
      role: { es: "Proyecto personal", en: "Personal project" },
      tech: ["Angular 16", "TypeScript", "i18n"],
      repo: "https://github.com/rolandoyanique/transfer-simulator"
    },
    {
      slug: "abm-empleado",
      title: { es: "Gestión de empleados", en: "Employee Management" },
      kind: "personal",
      featured: false,
      summary: {
        es: "CRUD con tabla paginada, orden, filtros, formularios y diálogos.",
        en: "CRUD with paginated table, sorting, filters, forms and dialogs."
      },
      challenge: {
        es: "Patrones de UI empresariales con Angular moderno.",
        en: "Enterprise UI patterns with modern Angular."
      },
      outcome: {
        es: "Angular 17 y Angular Material con componentes reutilizables.",
        en: "Angular 17 and Angular Material with reusable components."
      },
      role: { es: "Proyecto personal", en: "Personal project" },
      tech: ["Angular 17", "Angular Material", "TypeScript"],
      repo: "https://github.com/rolandoyanique/ABMEmpleado"
    }
  ],
  experience: [
    {
      company: "EsApp",
      context: { es: "Consultora · proyecto para el Banco Nacional de Bolivia · presencial", en: "Consultancy · project for Banco Nacional de Bolivia · on-site" },
      role: { es: "Desarrollador Full Stack", en: "Full Stack Developer" },
      start: "2025-11",
      end: "2026-12",
      highlights: [
        { es: "Módulo de clientes jurídicos del core bancario con .NET y SQL Server.", en: "Corporate-clients module of the core banking system with .NET and SQL Server." },
        { es: "Frontend con Nuxt 4 y PrimeVue, e integración con los endpoints.", en: "Frontend with Nuxt 4 and PrimeVue, integrated with the endpoints." },
        { es: "Migración de datos heredados con integridad y consistencia.", en: "Legacy data migration with integrity and consistency." },
        { es: "Optimización de consultas SQL para reportes y procesos críticos.", en: "SQL query tuning for reports and critical processes." },
        { es: "Desarrollo asistido con Claude Code y OpenCode.", en: "AI-assisted development with Claude Code and OpenCode." }
      ],
      tech: ["Nuxt 4", "PrimeVue", "TypeScript", ".NET", "ASP.NET Web Forms", "SQL Server", "Claude Code"]
    },
    {
      company: "Banco de Desarrollo Productivo (BDP)",
      role: { es: "Desarrollador Full Stack & DBA", en: "Full Stack Developer & DBA" },
      start: "2023-08",
      end: "2025-10",
      highlights: [
        { es: "Sistema de Fideicomiso en Oracle APEX 19c con servidores espejo y balance de carga.", en: "Trust fund system on Oracle APEX 19c with mirrored servers and load balancing." },
        { es: "Administración y modelado de PostgreSQL 16 para el módulo de clientes.", en: "PostgreSQL 16 administration and modeling for the clients module." },
        { es: "Angular 14 + Spring Boot: 30% menos tiempo de carga.", en: "Angular 14 + Spring Boot: 30% faster load times." },
        { es: "SCRUM, Docker, Jenkins y CI/CD.", en: "SCRUM, Docker, Jenkins and CI/CD." }
      ],
      tech: ["Angular 14", "TypeScript", "Spring Boot", "Java 11", "Oracle 19c", "Oracle APEX", "PostgreSQL 16", "Docker", "Jenkins"]
    },
    {
      company: "Dirección General de Migración",
      role: { es: "Encargado de Base de Datos / Full Stack", en: "Database Lead / Full Stack" },
      start: "2022-03",
      end: "2023-07",
      highlights: [
        { es: "Administración de PostgreSQL 9–12 y Oracle; respaldo y recuperación.", en: "PostgreSQL 9–12 and Oracle administration; backup and recovery." },
        { es: "Reportes estadísticos 40% más rápidos.", en: "Statistical reports 40% faster." },
        { es: "Esquemas, usuarios, roles y permisos; automatización con SQL y PL/pgSQL.", en: "Schemas, users, roles and permissions; automation with SQL and PL/pgSQL." },
        { es: "Apps web y de escritorio para seguimiento migratorio (Vue, Python, Flutter).", en: "Web and desktop apps for immigration tracking (Vue, Python, Flutter)." },
        { es: "Integración con Firestore y soporte de pods en Kubernetes (básico).", en: "Firestore integration and basic Kubernetes pod support." }
      ],
      tech: ["PostgreSQL", "Oracle", "Python", "Vue.js", "Flutter", "Firestore", "Docker", "Kubernetes"]
    },
    {
      company: "Freelance",
      role: { es: "Soporte técnico independiente", en: "Independent IT support" },
      start: "2021-05",
      end: "2022-02",
      highlights: [],
      tech: []
    },
    {
      company: "Daza Software S.A.",
      context: { es: "Software bursátil para bancos", en: "Securities software for banks" },
      role: { es: "Analista y Programador Senior", en: "Senior Analyst Programmer" },
      start: "2014-02",
      end: "2021-04",
      highlights: [
        { es: "Aplicaciones web bursátiles para bancos, de punta a punta.", en: "End-to-end securities web applications for banks." },
        { es: "Oracle 9i–12c: procedimientos, funciones y triggers en PL/SQL.", en: "Oracle 9i–12c: PL/SQL procedures, functions and triggers." },
        { es: "Reportes con JasperReports e integración de APIs REST financieras.", en: "JasperReports reporting and financial REST API integration." },
        { es: "Ciclo completo: análisis, modelado de datos, desarrollo, pruebas y soporte.", en: "Full lifecycle: analysis, data modeling, development, testing and support." }
      ],
      tech: ["Oracle", "PL/SQL", "PHP", "JavaScript", "jQuery", "JasperReports"]
    },
    {
      company: "Acterna Comunicaciones Ltda.",
      role: { es: "Técnico Instalador", en: "Field Installation Technician" },
      start: "2012-11",
      end: "2013-03",
      highlights: [],
      tech: []
    },
    {
      company: "Global Recyclers SRL",
      role: { es: "Encargado de Sistemas", en: "IT Lead" },
      start: "2011-05",
      end: "2012-10",
      highlights: [
        { es: "Responsable de los sistemas informáticos de la empresa.", en: "Responsible for the company's IT systems." }
      ],
      tech: []
    },
    {
      company: "Fondo Nacional de Desarrollo Regional (FNDR)",
      context: { es: "Pasantía · Departamento de Sistemas", en: "Internship · IT Department" },
      role: { es: "Pasante de sistemas", en: "IT Intern" },
      start: "2010-08",
      end: "2010-11",
      highlights: [
        { es: "Implantó el inventario de hardware y software de servidores y estaciones.", en: "Rolled out hardware and software inventory for servers and workstations." },
        { es: "Mejoró el sistema de documentación y archivo MultiDoc 2.0.", en: "Improved the MultiDoc 2.0 document and archive system." },
        { es: "Prototipo del Sistema de Control y Asignación de Sistemas.", en: "Prototyped the Systems Control and Assignment System." }
      ],
      tech: []
    },
    {
      company: "E.I.S. \"Pedro Domingo Murillo\"",
      context: { es: "Gestión I/2009 · ad honorem", en: "First term 2009 · volunteer" },
      role: { es: "Auxiliar de docencia, Informática III", en: "Teaching Assistant, Computing III" },
      start: "2009-02",
      end: "2009-07",
      highlights: [],
      tech: []
    }
  ],
  education: [
    {
      title: { es: "Técnico Superior en Informática Industrial", en: "Higher Technical Degree in Industrial Computing" },
      institution: "E.I.S. \"Pedro Domingo Murillo\"",
      period: "2007–2010",
      status: { es: "Titulado (2012)", en: "Degree awarded (2012)" }
    },
    {
      title: { es: "Licenciatura en Administración de Empresas", en: "Bachelor's in Business Administration" },
      institution: "Universidad Tecnológica Boliviana",
      period: "2014–2019",
      status: { es: "Egresado", en: "Coursework completed" }
    },
    {
      title: { es: "Bachiller en Humanidades", en: "High School Diploma (Humanities)" },
      institution: "Universidad Mayor de San Andrés (diploma)",
      period: "2007",
      status: { es: "Concluido", en: "Completed" }
    }
  ],
  certifications: [
    { name: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "2025-08", credentialId: "102100473OCI25AICFA" },
    { name: "MySQL Implementation Certified Associate", issuer: "Oracle", date: "2025-07", credentialId: "102100473MYSQLIMPOCA" }
  ],
  // Cursos con constancia en la carpeta de certificados. Se omiten los no técnicos (dibujo, YouTube, deporte).
  training: [
    {
      id: "ai",
      category: { es: "Inteligencia artificial", en: "Artificial intelligence" },
      courses: [
        { name: "Claude Code: Guía completa para desarrolladores", issuer: "DevTalles · Udemy", year: 2026, hours: 19 },
        { name: "Ingeniería de prompts: Para la vida real", issuer: "DevTalles · Udemy", year: 2026, hours: 2.5 },
        { name: "Iniciación al Desarrollo con IA", issuer: "BIG school", year: 2026, hours: 4 },
        { name: "Desarrollo con IA", issuer: "BIG school", year: 2025, hours: 6 },
        { name: "De 0 a 100 con Machine Learning y AI", issuer: "Workana", year: 2025 }
      ]
    },
    {
      id: "frontend",
      category: { es: "Frontend", en: "Frontend" },
      courses: [
        { name: "Angular 14: La Guía Completa + 15 Proyectos", issuer: "Udemy", year: 2026, hours: 17 },
        { name: "React esencial", issuer: "LinkedIn Learning", year: 2026, hours: 3.5 },
        { name: "Domina TypeScript", issuer: "LinkedIn Learning", year: 2026, hours: 1.5 },
        { name: "Universidad HTML", issuer: "Udemy", year: 2024, hours: 6.5 },
        { name: "Universidad Angular: de cero a experto", issuer: "Udemy", year: 2023, hours: 17.5 },
        { name: "Vue JS 2 y 3: aplicaciones web modernas", issuer: "Udemy", year: 2021, hours: 14 },
        { name: "TypeScript de 0 a 100", issuer: "Udemy", year: 2021, hours: 3.5 },
        { name: "AngularJS (seminario taller)", issuer: "ICEI S.R.L.", year: 2016, hours: 10 }
      ]
    },
    {
      id: "data",
      category: { es: "Bases de datos", en: "Databases" },
      courses: [
        { name: "Oracle Database 11g: Lenguaje SQL (DBA1)", issuer: "Oracle University · STC", year: 2015, hours: 72 },
        { name: "MongoDB: de cero a experto", issuer: "Udemy", year: 2021, hours: 7.5 }
      ]
    },
    {
      id: "devops-mobile",
      category: { es: "DevOps y móvil", en: "DevOps and mobile" },
      courses: [
        { name: "Curso Profesional de Docker", issuer: "Código Facilito", year: 2025, hours: 3.5 },
        { name: "Aplicaciones Android con Kotlin", issuer: "Netzun", year: 2026, hours: 4 },
        { name: "Kotlin: Básico - Intermedio", issuer: "Netzun", year: 2024, hours: 5 }
      ]
    },
    {
      id: "security",
      category: { es: "Ciberseguridad y sistemas", en: "Security and systems" },
      courses: [
        { name: "Hacking Ético: de 0 a hackear aplicaciones", issuer: "BIG school", year: 2026, hours: 6 },
        { name: "Programa de ciberseguridad con NIST CSF", issuer: "Seguridad Cero", year: 2021, hours: 4 },
        { name: "Fundamentos de Ethical Hacking", issuer: "Seguridad Cero", year: 2021, hours: 4 },
        { name: "Termux: hacking ético y pentesting", issuer: "itoo", year: 2021, hours: 2 },
        { name: "Ruta de hacking ético: pentesting, Nmap/Shodan, Android, ingeniería social", issuer: "ArtistCode", year: 2021 },
        { name: "GNU/Linux y laboratorio virtual", issuer: "ArtistCode", year: 2021 },
        { name: "Ciclo de software libre: redes IP, Linux, desarrollo web", issuer: "E.I.S. Pedro Domingo Murillo", year: 2009 }
      ]
    },
    {
      id: "public",
      category: { es: "Gestión pública", en: "Public administration (Bolivia)" },
      courses: [
        { name: "Responsabilidad por la Función Pública", issuer: "CENCAP", year: 2023, hours: 10 },
        { name: "Ley N° 1178 (competencia básica, 84 pts)", issuer: "CENCAP", year: 2023, hours: 10 },
        { name: "Ley N° 1178: Sistema de Administración y Control Gubernamental", issuer: "Curso virtual", year: 2022, hours: 20 },
        { name: "Políticas Públicas", issuer: "Curso virtual", year: 2022, hours: 14 }
      ]
    },
    {
      id: "business",
      category: { es: "Negocios y habilidades", en: "Business and soft skills" },
      courses: [
        { name: "Neuromarketing", issuer: "UTB Internacional", year: 2016, hours: 16 },
        { name: "Gestión Estratégica de Costos", issuer: "UTB Internacional", year: 2015, hours: 8 },
        { name: "Manejo y Normas del Mercado de Valores", issuer: "UTB Internacional", year: 2014, hours: 12 },
        { name: "Parámetros competitivos del futuro profesional", issuer: "Gruppo AVANTI", year: 2009, hours: 60 }
      ]
    },
    {
      id: "languages",
      category: { es: "Idiomas", en: "Languages" },
      courses: [
        { name: "Inglés Básico, módulos 1 a 3", issuer: "Fundación INFOCAL", year: 2011, hours: 160 },
        { name: "Aymara I y Quechua I", issuer: "Universidad Tomás Frías · CEUB", year: 2015, hours: 85 }
      ]
    }
  ],
  learning: [
    { es: "Agentes de IA y MCP", en: "AI agents and MCP" },
    { es: "React", en: "React" },
    { es: "Kotlin y Android", en: "Kotlin and Android" }
  ],
  languages: [
    { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
    { name: { es: "Inglés", en: "English" }, level: { es: "Básico-intermedio (A2)", en: "Elementary (A2)" } },
    { name: { es: "Aymara y Quechua", en: "Aymara and Quechua" }, level: { es: "Nivel I", en: "Level I" } }
  ],
  faq: [
    {
      question: { es: "¿Qué tipo de puesto buscas?", en: "What kind of role are you looking for?" },
      answer: {
        es: "Full Stack con foco en banca o datos, donde pueda usar IA en el flujo de desarrollo. Disponible de inmediato.",
        en: "Full stack with a banking or data focus, where I can use AI in the development workflow. Available immediately."
      }
    },
    {
      question: { es: "¿Cuál es tu experiencia en bases de datos?", en: "What is your database experience?" },
      answer: {
        es: "Más de diez años con Oracle (9i a 19c, PL/SQL, APEX), PostgreSQL 9 a 16, SQL Server y MySQL, con certificación Oracle en MySQL.",
        en: "Over ten years with Oracle (9i to 19c, PL/SQL, APEX), PostgreSQL 9 to 16, SQL Server and MySQL, with an Oracle MySQL certification."
      }
    },
    {
      question: { es: "¿Cómo usas la IA al programar?", en: "How do you use AI when coding?" },
      answer: {
        es: "Uso Claude Code y OpenCode para explorar, migrar y probar código, siempre con especificación previa, revisión humana y CI.",
        en: "I use Claude Code and OpenCode to explore, migrate and test code, always with an upfront spec, human review and CI."
      }
    },
    {
      question: { es: "¿Dónde estás y cómo te contacto?", en: "Where are you based and how do I reach you?" },
      answer: {
        es: "En La Paz, Bolivia (UTC-4). Escríbeme a rolandoyanique@gmail.com o por LinkedIn.",
        en: "La Paz, Bolivia (UTC-4). Email me at rolandoyanique@gmail.com or reach me on LinkedIn."
      }
    }
  ]
});

export type { Profile } from "./schema";

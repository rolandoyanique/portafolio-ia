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
  links: {
    github: "https://github.com/rolandoyanique",
    linkedin: "https://www.linkedin.com/in/rolandoyanique/"
  },
  careerStart: "2014-02",
  availability: { es: "Disponible de inmediato", en: "Available immediately" },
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
    { group: { es: "Datos", en: "Data" }, items: ["Oracle 19c / PL/SQL", "Oracle APEX", "PostgreSQL / PL/pgSQL", "SQL Server", "MySQL", "MongoDB"] },
    { group: { es: "IA", en: "AI" }, items: ["Claude Code", "OpenCode", "Ingeniería de prompts", "Gemini API", "OCI AI"] },
    { group: { es: "DevOps", en: "DevOps" }, items: ["Docker", "Jenkins", "CI/CD", "Git / GitHub", "Cloudflare", "Kubernetes (básico)"] },
    { group: { es: "Móvil", en: "Mobile" }, items: ["Kotlin", "Jetpack Compose", "Flutter"] }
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
      tech: ["Oracle 19c", "Oracle APEX 19c", "PL/SQL"]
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
      tech: ["PostgreSQL", "Oracle", "PL/pgSQL", "Python", "Vue.js"]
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
      tech: ["Angular 14", "Spring Boot", "Java 11", "PostgreSQL 16", "Jenkins"]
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
      repo: "https://github.com/rolandoyanique"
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
      tech: ["Angular 14", "Spring Boot", "Java 11", "Oracle 19c", "Oracle APEX", "PostgreSQL 16", "Docker", "Jenkins"]
    },
    {
      company: "Dirección General de Migración",
      role: { es: "Encargado de Base de Datos / Full Stack", en: "Database Lead / Full Stack" },
      start: "2022-03",
      end: "2023-07",
      highlights: [
        { es: "Administración de PostgreSQL 9–12 y Oracle; respaldo y recuperación.", en: "PostgreSQL 9–12 and Oracle administration; backup and recovery." },
        { es: "Reportes estadísticos 40% más rápidos.", en: "Statistical reports 40% faster." },
        { es: "Apps web y de escritorio para seguimiento migratorio (Vue, Python, Flutter).", en: "Web and desktop apps for immigration tracking (Vue, Python, Flutter)." }
      ],
      tech: ["PostgreSQL", "Oracle", "Python", "Vue.js", "Flutter", "Firestore", "Docker"]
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
        { es: "Reportes con JasperReports e integración de APIs REST financieras.", en: "JasperReports reporting and financial REST API integration." }
      ],
      tech: ["Oracle", "PL/SQL", "PHP", "JavaScript", "jQuery", "JasperReports"]
    },
    {
      company: "Global Recyclers · Acterna · FNDR",
      role: { es: "Sistemas e infraestructura (inicios)", en: "IT systems and infrastructure (early career)" },
      start: "2010-08",
      end: "2013-03",
      highlights: [
        { es: "Encargado de sistemas, técnico instalador y pasantía en el Departamento de Sistemas del FNDR.", en: "IT lead, field technician and internship at FNDR's IT department." }
      ],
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
    }
  ],
  certifications: [
    { name: "OCI 2025 Certified AI Foundations Associate", issuer: "Oracle", date: "2025-08", credentialId: "102100473OCI25AICFA" },
    { name: "MySQL Implementation Certified Associate", issuer: "Oracle", date: "2025-07", credentialId: "102100473MYSQLIMPOCA" }
  ],
  aiTraining: [
    { name: "Claude Code: Guía completa para desarrolladores", issuer: "DevTalles · Udemy", year: 2026, hours: 19 },
    { name: "Ingeniería de prompts: Para la vida real", issuer: "DevTalles · Udemy", year: 2026, hours: 2.5 },
    { name: "Desarrollo con IA", issuer: "BIG school", year: 2026, hours: 4 },
    { name: "Desarrollo con IA", issuer: "BIG school", year: 2025, hours: 6 }
  ],
  learning: [
    { es: "Agentes de IA y MCP", en: "AI agents and MCP" },
    { es: "React", en: "React" },
    { es: "Kotlin y Android", en: "Kotlin and Android" }
  ],
  languages: [
    { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
    { name: { es: "Inglés", en: "English" }, level: { es: "Básico-intermedio (A2)", en: "Elementary (A2)" } }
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

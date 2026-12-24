export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: "Frontend" | "Backend" | "Full Stack" | "Datos";
  summary: string;
  technologies: string[];
  accent: "cyan" | "lime" | "magenta" | "amber";
  example: boolean;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
};

export type PortfolioData = {
  name: string;
  headline: string;
  location: string;
  email: string;
  about: string;
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
};

export const fallbackPortfolio: PortfolioData = {
  name: "Rolando Yanique Cespedes",
  headline: "Full Stack Developer",
  location: "La Paz / El Alto, Bolivia",
  email: "rolandoyanique@gmail.com",
  about:
    "Desarrollador Full Stack con más de 9 años de experiencia creando aplicaciones web robustas, sistemas bancarios escalables e integraciones que convierten procesos complejos en productos confiables.",
  skills: [
    {
      title: "Frontend",
      skills: ["TypeScript", "JavaScript", "Angular", "Vue", "HTML5"]
    },
    {
      title: "Backend",
      skills: ["Spring Boot", "Node.js", "FastAPI", "PHP", "APIs REST"]
    },
    {
      title: "Datos",
      skills: ["PostgreSQL", "Oracle", "Oracle APEX", "SQL"]
    },
    {
      title: "Entrega",
      skills: ["Git", "GitHub", "SCRUM", "JasperReports"]
    }
  ],
  projects: [
    {
      slug: "nexo-banking",
      title: "Nexo Banking",
      category: "Full Stack",
      summary: "Interfaz operativa para módulos bancarios de alta demanda.",
      technologies: ["Angular", "Spring Boot", "Oracle"],
      accent: "cyan",
      example: true
    },
    {
      slug: "migratio-analytics",
      title: "Migratio Analytics",
      category: "Datos",
      summary: "Panel de seguimiento y reportes para operaciones institucionales.",
      technologies: ["PostgreSQL", "Python", "Vue"],
      accent: "lime",
      example: true
    },
    {
      slug: "core-commerce",
      title: "Core Commerce",
      category: "Frontend",
      summary: "Experiencia de compra modular preparada para integraciones API.",
      technologies: ["React", "TypeScript", "REST"],
      accent: "magenta",
      example: true
    },
    {
      slug: "orbit-api",
      title: "Orbit API",
      category: "Backend",
      summary: "Servicio de integración para centralizar datos y operaciones.",
      technologies: ["Node.js", "Fastify", "PostgreSQL"],
      accent: "amber",
      example: true
    }
  ],
  experience: [
    {
      role: "Desarrollador Frontend Vue",
      company: "EsApp · La Paz, Bolivia",
      period: "Nov. 2025 — Actualidad",
      description:
        "Desarrollo de aplicaciones para clientes jurídicos Core, análisis UX/UI e integración de endpoints con componentes frontend.",
      technologies: ["Nuxt 4", "PrimeVue", "TypeScript"]
    },
    {
      role: "Desarrollador Frontend Angular",
      company: "Banco de Desarrollo Productivo · La Paz, Bolivia",
      period: "Ago. 2023 — Oct. 2025",
      description:
        "Desarrollo de sistemas bancarios internos y mejoras que redujeron en 30% los tiempos de carga de módulos.",
      technologies: ["Angular", "Spring Boot", "Oracle APEX"]
    },
    {
      role: "Encargado de Base de Datos",
      company: "Dirección General de Migración · La Paz, Bolivia",
      period: "Mar. 2022 — Jul. 2023",
      description:
        "Administración Oracle y soluciones para seguimiento migratorio que mejoraron la generación de reportes en 40%.",
      technologies: ["PostgreSQL", "Python", "Flutter", "Vue"]
    },
    {
      role: "Desarrollador Web Full Stack",
      company: "Dazasoftware · La Paz, Bolivia",
      period: "Feb. 2014 — Mar. 2021",
      description:
        "Desarrollo y soporte de aplicaciones bursátiles bancarias e integración de APIs RESTful para servicios financieros.",
      technologies: ["PHP", "JavaScript", "Oracle"]
    }
  ]
};

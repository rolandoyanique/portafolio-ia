import type { Locale } from "../content/schema";

export const ui = {
  es: {
    htmlTitle: "Rolando Yanique · Full Stack Engineer potenciado con IA",
    description:
      "Full Stack Engineer y Data Engineer con más de una década en banca y gobierno. Angular, Vue, Spring Boot, .NET, Oracle y PostgreSQL, con desarrollo asistido por IA.",
    skip: "Saltar al contenido",
    nav: { work: "Proyectos", experience: "Experiencia", ai: "IA", contact: "Contacto", cv: "CV" },
    yearsLabel: "años en desarrollo de software",
    ctaContact: "Hablemos",
    ctaCv: "Descargar CV",
    ctaAsk: "Pregúntale a mi CV",
    ctaCvWeb: "Ver CV completo",
    askLabel: "Pregunta rápida al asistente:",
    photoAlt: "Foto de Rolando Yanique",
    earlyCareer: "Inicios de carrera",
    trainingMore: (n: number) => `Ver los ${n} cursos en el CV completo`,
    palette: {
      open: "Abrir menú de comandos",
      placeholder: "Buscar sección, proyecto o acción…",
      empty: "Sin resultados",
      sections: "Secciones",
      projects: "Casos de estudio",
      actions: "Acciones",
      theme: "Cambiar tema claro/oscuro",
      email: "Escribir un correo"
    },
    caseStudy: {
      open: "Ver caso de estudio",
      back: "Volver a proyectos",
      architecture: "Arquitectura",
      decisions: "Decisiones clave",
      next: "Siguiente caso"
    },
    cv: {
      title: "CV · Rolando Yanique Céspedes",
      print: "Imprimir o guardar PDF",
      download: "Descargar PDF",
      profile: "Perfil profesional",
      achievements: "Logros clave",
      experience: "Experiencia laboral",
      skills: "Habilidades técnicas",
      certifications: "Certificaciones",
      education: "Formación académica",
      courses: "Cursos y capacitación",
      languages: "Idiomas",
      projects: "Proyectos personales",
      back: "Volver al portafolio"
    },
    themeToggle: "Cambiar tema claro/oscuro",
    langSwitch: "English",
    sections: {
      roles: "Qué hago",
      work: "Proyectos destacados",
      morework: "Otros proyectos",
      ai: "Cómo trabajo con IA",
      experience: "Experiencia",
      skills: "Stack",
      credentials: "Certificaciones y formación",
      contact: "Contacto"
    },
    project: {
      challenge: "Reto",
      outcome: "Resultado",
      role: "Rol",
      code: "Código",
      demo: "Demo",
      privateCode: "Código privado del cliente",
      professional: "Profesional",
      personal: "Personal"
    },
    present: "Actualidad",
    aiTraining: "Formación en IA",
    certifications: "Certificaciones",
    education: "Formación académica",
    learning: "Aprendiendo ahora",
    languages: "Idiomas",
    credentialId: "ID",
    chat: {
      title: "Pregúntale a mi CV",
      intro: "Un asistente con IA responde con la información de este portafolio. Puede equivocarse: confirma lo importante conmigo.",
      placeholder: "Ej.: ¿Qué experiencia tiene con Oracle?",
      send: "Enviar",
      sending: "Pensando…",
      fallback: "El asistente no está disponible ahora. Estas respuestas pueden ayudarte:",
      error: "No se pudo obtener respuesta. Intenta de nuevo más tarde.",
      you: "Tú",
      assistant: "Asistente"
    },
    contact: {
      lead: "¿Tienes un puesto o un proyecto? Escríbeme y te respondo pronto.",
      name: "Nombre",
      email: "Correo",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje recibido. Te responderé pronto.",
      error: "No se pudo enviar. Escríbeme directamente al correo."
    },
    footer: "Hecho con Astro y Cloudflare. Contenido legible por IA en"
  },
  en: {
    htmlTitle: "Rolando Yanique · AI-Augmented Full Stack Engineer",
    description:
      "Full Stack and Data Engineer with over a decade in banking and government. Angular, Vue, Spring Boot, .NET, Oracle and PostgreSQL, with AI-assisted development.",
    skip: "Skip to content",
    nav: { work: "Projects", experience: "Experience", ai: "AI", contact: "Contact", cv: "CV" },
    yearsLabel: "years in software development",
    ctaContact: "Let's talk",
    ctaCv: "Download CV",
    ctaAsk: "Ask my CV",
    ctaCvWeb: "View full CV",
    askLabel: "Quick question for the assistant:",
    photoAlt: "Photo of Rolando Yanique",
    earlyCareer: "Early career",
    trainingMore: (n: number) => `See all ${n} courses in the full CV`,
    palette: {
      open: "Open command menu",
      placeholder: "Search a section, project or action…",
      empty: "No results",
      sections: "Sections",
      projects: "Case studies",
      actions: "Actions",
      theme: "Toggle light/dark theme",
      email: "Send an email"
    },
    caseStudy: {
      open: "Read case study",
      back: "Back to projects",
      architecture: "Architecture",
      decisions: "Key decisions",
      next: "Next case"
    },
    cv: {
      title: "CV · Rolando Yanique Céspedes",
      print: "Print or save as PDF",
      download: "Download PDF",
      profile: "Professional summary",
      achievements: "Key achievements",
      experience: "Work experience",
      skills: "Technical skills",
      certifications: "Certifications",
      education: "Education",
      courses: "Courses and training",
      languages: "Languages",
      projects: "Personal projects",
      back: "Back to portfolio"
    },
    themeToggle: "Toggle light/dark theme",
    langSwitch: "Español",
    sections: {
      roles: "What I do",
      work: "Featured projects",
      morework: "More projects",
      ai: "How I work with AI",
      experience: "Experience",
      skills: "Stack",
      credentials: "Certifications and education",
      contact: "Contact"
    },
    project: {
      challenge: "Challenge",
      outcome: "Outcome",
      role: "Role",
      code: "Code",
      demo: "Demo",
      privateCode: "Client's private code",
      professional: "Professional",
      personal: "Personal"
    },
    present: "Present",
    aiTraining: "AI training",
    certifications: "Certifications",
    education: "Education",
    learning: "Currently learning",
    languages: "Languages",
    credentialId: "ID",
    chat: {
      title: "Ask my CV",
      intro: "An AI assistant answers using the information on this site. It can be wrong: confirm anything important with me.",
      placeholder: "E.g. What Oracle experience does he have?",
      send: "Send",
      sending: "Thinking…",
      fallback: "The assistant is unavailable right now. These answers may help:",
      error: "Couldn't get an answer. Please try again later.",
      you: "You",
      assistant: "Assistant"
    },
    contact: {
      lead: "Have a role or a project? Write to me and I'll reply soon.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Message received. I'll get back to you soon.",
      error: "Couldn't send it. Please email me directly."
    },
    footer: "Built with Astro and Cloudflare. AI-readable content at"
  }
} satisfies Record<Locale, unknown>;

export type UI = (typeof ui)["es"];

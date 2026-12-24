import type { Locale } from "../content/schema";

export const ui = {
  es: {
    htmlTitle: "Rolando Yanique · Full Stack Engineer potenciado con IA",
    description:
      "Full Stack Engineer y Data Engineer con más de una década en banca y gobierno. Angular, Vue, Spring Boot, .NET, Oracle y PostgreSQL, con desarrollo asistido por IA.",
    skip: "Saltar al contenido",
    nav: { work: "Proyectos", experience: "Experiencia", ai: "IA", contact: "Contacto" },
    yearsLabel: "años en desarrollo de software",
    ctaContact: "Hablemos",
    ctaCv: "Descargar CV",
    ctaAsk: "Pregúntale a mi CV",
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
    nav: { work: "Projects", experience: "Experience", ai: "AI", contact: "Contact" },
    yearsLabel: "years in software development",
    ctaContact: "Let's talk",
    ctaCv: "Download CV",
    ctaAsk: "Ask my CV",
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

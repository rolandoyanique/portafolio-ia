import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Mail,
  MapPin,
  Menu,
  Orbit,
  Send,
  Sparkles,
  X
} from "lucide-react";
import {
  fallbackPortfolio,
  type PortfolioData,
  type Project
} from "./data/portfolio";
import { getPortfolio, submitContact, type ContactInput } from "./lib/api";

const navItems = [
  ["Inicio", "inicio"],
  ["Perfil", "perfil"],
  ["Stack", "stack"],
  ["Proyectos", "proyectos"],
  ["Trayectoria", "trayectoria"],
  ["Contacto", "contacto"]
] as const;

const filters = ["Todo", "Frontend", "Backend", "Full Stack", "Datos"] as const;
type Filter = (typeof filters)[number];

const emptyContact: ContactInput = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

function projectClass(project: Project): string {
  return `project-card project-card--${project.accent}`;
}

export function App() {
  const [portfolio, setPortfolio] = useState<PortfolioData>(fallbackPortfolio);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>("Todo");
  const [contact, setContact] = useState<ContactInput>(emptyContact);
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    void getPortfolio().then(setPortfolio);
  }, []);

  const projects = portfolio.projects.filter(
    (project) => filter === "Todo" || project.category === filter
  );

  function updateContact(field: keyof ContactInput, value: string): void {
    setContact((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setContactStatus("sending");

    try {
      await submitContact(contact);
      setContact(emptyContact);
      setContactStatus("success");
    } catch {
      setContactStatus("error");
    }
  }

  function closeMenu(): void {
    setIsMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span className="portal-mark" aria-hidden="true"><Orbit size={18} /></span>
          <span>ROLANDO YANIQUE <strong>CESPEDES</strong></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Cerrar navegación" : "Abrir navegación"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={isMenuOpen ? "site-nav site-nav--open" : "site-nav"} aria-label="Navegación principal">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <img
            className="hero-art"
            src="/images/presentation-background.png"
            alt="Ilustración de presentación del portfolio"
          />
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-content content-width">
            <p className="eyebrow"><Sparkles size={14} /> DISPONIBLE PARA NUEVAS MISIONES</p>
            <p className="hero-kicker">Hola, soy</p>
            <h1 className="hero-name">
              <span>ROLANDO</span>
              <span>YANIQUE</span>
              <span>CESPEDES</span>
            </h1>
            <p className="hero-role">{portfolio.headline}</p>
            <p className="hero-copy">
              Construyo aplicaciones web y bancarias escalables con una mentalidad clara:
              resolver problemas complejos sin perder de vista a las personas.
            </p>
            <div className="hero-actions">
              <a className="button button--primary" href="#proyectos">
                Explorar proyectos <ArrowDownRight size={17} />
              </a>
              <a className="button button--ghost" href="#contacto">
                Iniciar contacto <ChevronRight size={17} />
              </a>
            </div>
            <div className="social-row" aria-label="Redes sociales">
              <a href="https://github.com/rolandoyanique" target="_blank" rel="noreferrer" aria-label="GitHub de Rolando Yanique">
                <Code2 size={19} />
              </a>
              <a href="https://www.linkedin.com/in/rolandoyanique/" target="_blank" rel="noreferrer" aria-label="LinkedIn de Rolando Yanique">
                <BriefcaseBusiness size={19} />
              </a>
              <a href={`mailto:${portfolio.email}`} aria-label="Enviar correo a Rolando Yanique">
                <Mail size={19} />
              </a>
            </div>
          </div>
          <a className="scroll-cue" href="#perfil">
            <span>SCROLL PARA EXPLORAR</span><span className="scroll-line" />
          </a>
        </section>

        <section className="metrics-section content-width" aria-label="Resultados profesionales">
          <article><strong>9<span>+</span></strong><p>Años creando<br />soluciones web</p></article>
          <article><strong>30<span>%</span></strong><p>Mejora en carga<br />de módulos</p></article>
          <article><strong>40<span>%</span></strong><p>Mejora en reportes<br />institucionales</p></article>
          <article><strong>∞</strong><p>Curiosidad por<br />aprender</p></article>
        </section>

        <section className="section content-width profile-section" id="perfil">
          <div className="section-label"><span>01</span> PERFIL</div>
          <div className="profile-layout">
            <div>
              <h2>Código con propósito.<br /><em>Impacto medible.</em></h2>
              <p className="lead-copy">{portfolio.about}</p>
              <a className="inline-link" href="#trayectoria">Ver trayectoria <ArrowUpRight size={17} /></a>
            </div>
            <aside className="mission-card">
              <div className="mission-card__top"><Code2 size={19} /> <span>MISSION_LOG.md</span><i /></div>
              <p>"La arquitectura no es burocracia: es la forma de que un producto pueda evolucionar sin perder el rumbo."</p>
              <div className="mission-card__location"><MapPin size={15} /> {portfolio.location}</div>
            </aside>
          </div>
        </section>

        <section className="section stack-section" id="stack">
          <div className="content-width">
            <div className="section-label"><span>02</span> STACK TECNOLÓGICO</div>
            <div className="stack-heading">
              <h2>Herramientas para<br /><em>múltiples dimensiones.</em></h2>
              <p>El stack correcto depende del problema. Estas son las tecnologías con las que trabajo para resolverlo.</p>
            </div>
            <div className="skills-grid">
              {portfolio.skills.map((group, index) => (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card__title">
                    {index === 0 ? <Code2 size={18} /> : index === 1 ? <Orbit size={18} /> : <Database size={18} />}
                    <h3>{group.title}</h3>
                    <span>0{index + 1}</span>
                  </div>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section content-width projects-section" id="proyectos">
          <div className="section-label"><span>03</span> PROYECTOS</div>
          <div className="projects-heading">
            <h2>Proyectos en<br /><em>esta dimensión.</em></h2>
            <p>Las tarjetas actuales son demostraciones visuales. Serán reemplazadas por casos reales con métricas y enlaces públicos.</p>
          </div>
          <div className="project-controls" role="group" aria-label="Filtrar proyectos">
            {filters.map((item) => (
              <button
                className={filter === item ? "filter-button filter-button--active" : "filter-button"}
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                aria-controls="project-list"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="projects-grid" id="project-list" aria-live="polite">
            {projects.length === 0 && (
              <p className="projects-empty" role="status">
                No hay proyectos disponibles en esta categoría.
              </p>
            )}
            {projects.map((project, index) => (
              <article className={projectClass(project)} key={project.slug}>
                <div className="project-screen" aria-hidden="true">
                  <div className="project-screen__toolbar"><i /><i /><i /><span>DEMO_{String(index + 1).padStart(2, "0")}</span></div>
                  <div className="project-screen__content">
                    <span className="screen-line screen-line--short" />
                    <span className="screen-line" />
                    <div className="screen-orbit"><span /></div>
                    <div className="screen-bars"><i /><i /><i /><i /></div>
                  </div>
                </div>
                <div className="project-meta"><span>{project.category}</span>{project.example && <span>CONCEPTO</span>}</div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="technology-list">
                  {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
                <div className="project-status"><span>CASO DE ESTUDIO</span><span>PRÓXIMAMENTE <ArrowUpRight size={15} /></span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section timeline-section" id="trayectoria">
          <div className="content-width">
            <div className="section-label"><span>04</span> TRAYECTORIA</div>
            <div className="timeline-heading">
              <h2>Experiencia que<br /><em>sobrevive portales.</em></h2>
              <p>Una trayectoria construida entre frontend, backend, datos y productos de operación crítica.</p>
            </div>
            <div className="timeline">
              {portfolio.experience.map((experience) => (
                <article className="timeline-item" key={`${experience.company}-${experience.period}`}>
                  <span className="timeline-node" aria-hidden="true" />
                  <div className="timeline-item__header">
                    <div><h3>{experience.role}</h3><p>{experience.company}</p></div>
                    <time>{experience.period}</time>
                  </div>
                  <p className="timeline-item__description">{experience.description}</p>
                  <div className="technology-list technology-list--muted">
                    {experience.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contacto">
          <div className="contact-portal" aria-hidden="true" />
          <div className="content-width contact-layout">
            <div className="contact-intro">
              <div className="section-label"><span>05</span> CONTACTO</div>
              <h2>¿Abrimos un<br /><em>nuevo portal?</em></h2>
              <p>Si tu equipo necesita una solución web confiable, conversemos sobre el siguiente reto.</p>
              <a href={`mailto:${portfolio.email}`} className="contact-email"><Mail size={18} /> {portfolio.email}</a>
              <div className="contact-links">
                <a href="https://github.com/rolandoyanique" target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub <ArrowUpRight size={14} /></a>
                <a href="https://www.linkedin.com/in/rolandoyanique/" target="_blank" rel="noreferrer"><BriefcaseBusiness size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>Nombre completo
                <input value={contact.name} onChange={(event) => updateContact("name", event.target.value)} name="name" required minLength={2} maxLength={100} placeholder="Tu nombre" />
              </label>
              <label>Correo electrónico
                <input value={contact.email} onChange={(event) => updateContact("email", event.target.value)} name="email" type="email" required placeholder="tu@email.com" />
              </label>
              <label>Asunto
                <input value={contact.subject} onChange={(event) => updateContact("subject", event.target.value)} name="subject" required minLength={3} maxLength={160} placeholder="¿En qué podemos colaborar?" />
              </label>
              <label>Mensaje
                <textarea value={contact.message} onChange={(event) => updateContact("message", event.target.value)} name="message" required minLength={10} maxLength={2000} placeholder="Cuéntame un poco sobre tu proyecto..." rows={5} />
              </label>
              <button className="button button--primary button--submit" type="submit" disabled={contactStatus === "sending"}>
                {contactStatus === "sending" ? "Enviando señal..." : "Enviar mensaje"} <Send size={17} />
              </button>
              {contactStatus === "success" && <p className="form-status form-status--success"><CheckCircle2 size={17} /> Señal recibida. Te responderé pronto.</p>}
              {contactStatus === "error" && <p className="form-status form-status--error">La transmisión falló. Escríbeme directamente al correo.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer content-width">
        <a className="brand" href="#inicio"><span className="portal-mark" aria-hidden="true"><Orbit size={18} /></span><span>ROLANDO YANIQUE <strong>CESPEDES</strong></span></a>
        <p>© {new Date().getFullYear()} Rolando Yanique Cespedes. Construido con React, Fastify y curiosidad interdimensional.</p>
        <a href="#inicio" className="back-to-top">VOLVER ARRIBA <ArrowUpRight size={15} /></a>
      </footer>
    </div>
  );
}

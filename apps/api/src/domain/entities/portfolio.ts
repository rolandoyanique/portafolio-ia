export interface Project {
  slug: string;
  title: string;
  category: "Frontend" | "Backend" | "Full Stack" | "Datos";
  summary: string;
  technologies: string[];
  accent: "cyan" | "lime" | "magenta" | "amber";
  example: boolean;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface Portfolio {
  name: string;
  headline: string;
  location: string;
  email: string;
  about: string;
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
}

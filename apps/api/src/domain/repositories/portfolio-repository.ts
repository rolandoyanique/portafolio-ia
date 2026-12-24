import type { Portfolio, Project } from "../entities/portfolio.js";

export interface PortfolioRepository {
  get(): Promise<Portfolio>;
  getProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
}

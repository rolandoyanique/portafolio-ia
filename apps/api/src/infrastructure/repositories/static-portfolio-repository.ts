import type { Portfolio, Project } from "../../domain/entities/portfolio.js";
import type { PortfolioRepository } from "../../domain/repositories/portfolio-repository.js";

export class StaticPortfolioRepository implements PortfolioRepository {
  constructor(private readonly portfolio: Portfolio) {}

  async get(): Promise<Portfolio> {
    return this.portfolio;
  }

  async getProjects(): Promise<Project[]> {
    return this.portfolio.projects;
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    return this.portfolio.projects.find((project) => project.slug === slug) ?? null;
  }
}

import type { Portfolio, Project } from "../../domain/entities/portfolio.js";
import type { PortfolioRepository } from "../../domain/repositories/portfolio-repository.js";
import type { DatabaseClient } from "../database/client.js";

type PortfolioRow = { payload: Portfolio };
type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export class PostgresPortfolioRepository implements PortfolioRepository {
  constructor(private readonly database: DatabaseClient) {}

  async seed(content: Portfolio): Promise<void> {
    await this.database`
      INSERT INTO portfolio_content (id, payload)
      VALUES ('main', ${this.database.json(content as unknown as JsonValue)})
      ON CONFLICT (id) DO UPDATE
      SET payload = EXCLUDED.payload, updated_at = NOW()
    `;
  }

  async get(): Promise<Portfolio> {
    const [row] = await this.database<PortfolioRow[]>`
      SELECT payload FROM portfolio_content WHERE id = 'main'
    `;

    if (!row) {
      throw new Error("Portfolio content has not been initialized.");
    }

    return row.payload;
  }

  async getProjects(): Promise<Project[]> {
    return (await this.get()).projects;
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    return (await this.get()).projects.find((project) => project.slug === slug) ?? null;
  }
}

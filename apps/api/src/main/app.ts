import "dotenv/config";
import cors from "@fastify/cors";
import Fastify from "fastify";
import { SubmitContact } from "../application/use-cases/submit-contact.js";
import { createDatabaseClient } from "../infrastructure/database/client.js";
import { portfolioData } from "../infrastructure/data/portfolio-data.js";
import { InMemoryContactRepository } from "../infrastructure/repositories/in-memory-contact-repository.js";
import { PostgresContactRepository } from "../infrastructure/repositories/postgres-contact-repository.js";
import { PostgresPortfolioRepository } from "../infrastructure/repositories/postgres-portfolio-repository.js";
import { StaticPortfolioRepository } from "../infrastructure/repositories/static-portfolio-repository.js";
import { contactRoutes } from "../presentation/http/routes/contact-routes.js";
import { healthRoutes } from "../presentation/http/routes/health-routes.js";
import { portfolioRoutes } from "../presentation/http/routes/portfolio-routes.js";

export async function buildApp() {
  const app = Fastify({ logger: true });
  const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
    : true;
  await app.register(cors, { origin: allowedOrigins });

  const connectionString = process.env.DATABASE_URL;
  const database = connectionString ? createDatabaseClient(connectionString) : null;
  const portfolioRepository = database
    ? new PostgresPortfolioRepository(database)
    : new StaticPortfolioRepository(portfolioData);
  const contactRepository = database
    ? new PostgresContactRepository(database)
    : new InMemoryContactRepository();

  if (portfolioRepository instanceof PostgresPortfolioRepository) {
    await portfolioRepository.seed(portfolioData);
  }

  if (database) {
    app.addHook("onClose", async () => database.end());
  }

  const submitContact = new SubmitContact(contactRepository);
  await app.register(healthRoutes);
  await portfolioRoutes(app, portfolioRepository);
  await contactRoutes(app, submitContact);

  return app;
}

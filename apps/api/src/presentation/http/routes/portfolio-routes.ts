import type { FastifyInstance } from "fastify";
import type { PortfolioRepository } from "../../../domain/repositories/portfolio-repository.js";

export async function portfolioRoutes(app: FastifyInstance, portfolioRepository: PortfolioRepository): Promise<void> {
  app.get("/api/v1/portfolio", async () => portfolioRepository.get());

  app.get("/api/v1/projects", async () => ({ projects: await portfolioRepository.getProjects() }));

  app.get<{ Params: { slug: string } }>("/api/v1/projects/:slug", async (request, reply) => {
    const project = await portfolioRepository.getProjectBySlug(request.params.slug);
    if (!project) {
      return reply.code(404).send({ error: "Project not found" });
    }

    return project;
  });
}

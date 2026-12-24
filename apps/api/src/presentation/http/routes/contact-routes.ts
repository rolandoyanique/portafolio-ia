import type { FastifyInstance } from "fastify";
import { ZodError } from "zod";
import type { SubmitContact } from "../../../application/use-cases/submit-contact.js";
import { contactSchema } from "../schemas/contact-schema.js";

export async function contactRoutes(app: FastifyInstance, submitContact: SubmitContact): Promise<void> {
  app.post("/api/v1/contact", async (request, reply) => {
    try {
      const input = contactSchema.parse(request.body);
      const contact = await submitContact.execute(input);
      return reply.code(201).send({ id: contact.id, createdAt: contact.createdAt.toISOString() });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({ error: "Invalid contact submission", details: error.flatten() });
      }
      throw error;
    }
  });
}

import { describe, expect, it } from "vitest";
import { SubmitContact } from "../../src/application/use-cases/submit-contact.js";
import { InMemoryContactRepository } from "../../src/infrastructure/repositories/in-memory-contact-repository.js";
import { contactSchema } from "../../src/presentation/http/schemas/contact-schema.js";

describe("contact submission", () => {
  it("validates a valid contact payload", () => {
    expect(contactSchema.parse({ name: "Ada Lovelace", email: "ada@example.com", subject: "Portfolio project", message: "I would like to discuss a project." })).toMatchObject({ name: "Ada Lovelace" });
  });

  it("rejects an invalid contact payload", () => {
    expect(() => contactSchema.parse({ name: "A", email: "invalid", subject: "Hi", message: "short" })).toThrow();
  });

  it("persists a valid contact through the use case", async () => {
    const useCase = new SubmitContact(new InMemoryContactRepository());
    const contact = await useCase.execute({ name: "Ada Lovelace", email: "ada@example.com", subject: "Portfolio project", message: "I would like to discuss a project." });

    expect(contact.id).toBeTruthy();
    expect(contact.createdAt).toBeInstanceOf(Date);
  });
});

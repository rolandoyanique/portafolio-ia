import { randomUUID } from "node:crypto";
import type { Contact, NewContact } from "../../domain/entities/contact.js";
import type { ContactRepository } from "../../domain/repositories/contact-repository.js";
import type { DatabaseClient } from "../database/client.js";

type ContactRow = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: Date;
};

export class PostgresContactRepository implements ContactRepository {
  constructor(private readonly database: DatabaseClient) {}

  async save(contact: NewContact): Promise<Contact> {
    const [saved] = await this.database<ContactRow[]>`
      INSERT INTO contact_messages (id, name, email, subject, message)
      VALUES (${randomUUID()}, ${contact.name}, ${contact.email}, ${contact.subject}, ${contact.message})
      RETURNING id, name, email, subject, message, created_at
    `;

    if (!saved) {
      throw new Error("Contact message was not persisted.");
    }

    return {
      id: saved.id,
      name: saved.name,
      email: saved.email,
      subject: saved.subject,
      message: saved.message,
      createdAt: new Date(saved.created_at)
    };
  }
}

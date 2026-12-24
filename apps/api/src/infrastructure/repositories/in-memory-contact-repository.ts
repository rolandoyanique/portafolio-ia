import { randomUUID } from "node:crypto";
import type { Contact, NewContact } from "../../domain/entities/contact.js";
import type { ContactRepository } from "../../domain/repositories/contact-repository.js";

/** Development adapter until persistent infrastructure is provisioned. */
export class InMemoryContactRepository implements ContactRepository {
  private readonly contacts: Contact[] = [];

  async save(contact: NewContact): Promise<Contact> {
    const savedContact: Contact = {
      id: randomUUID(),
      ...contact,
      createdAt: new Date(),
    };

    this.contacts.push(savedContact);
    return savedContact;
  }
}

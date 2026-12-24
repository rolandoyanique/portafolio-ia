import type { Contact, NewContact } from "../../domain/entities/contact.js";
import type { ContactRepository } from "../../domain/repositories/contact-repository.js";

export class SubmitContact {
  constructor(private readonly contactRepository: ContactRepository) {}

  async execute(contact: NewContact): Promise<Contact> {
    return this.contactRepository.save(contact);
  }
}

import type { Contact, NewContact } from "../entities/contact.js";

export interface ContactRepository {
  save(contact: NewContact): Promise<Contact>;
}

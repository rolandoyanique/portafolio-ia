export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
}

export type NewContact = Omit<Contact, "id" | "createdAt">;

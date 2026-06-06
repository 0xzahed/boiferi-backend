import { ContactRepository } from '../repositories/contact.repository';
import { NotFoundException } from '@boiferi/shared';

export class ContactService {
  private readonly repository = new ContactRepository();

  async submitContact(data: { name: string; email: string; subject: string; message: string }) {
    return this.repository.create(data);
  }

  async listContacts() {
    return this.repository.findAll();
  }

  async markAsRead(id: string) {
    const contact = await this.repository.findById(id);
    if (!contact) throw new NotFoundException('Contact not found');
    return this.repository.update(id, { read: true });
  }
}

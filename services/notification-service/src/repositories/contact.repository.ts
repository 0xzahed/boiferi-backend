import { prisma } from '../utils/prisma';

export class ContactRepository {
  async findById(id: string) {
    return prisma.contact.findUnique({ where: { id } });
  }

  async findAll() {
    return prisma.contact.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(data: any) {
    return prisma.contact.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.contact.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.contact.delete({ where: { id } });
  }
}

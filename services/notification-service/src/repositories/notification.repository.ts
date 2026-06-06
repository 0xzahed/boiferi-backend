import { prisma } from '../utils/prisma';

export class NotificationRepository {
  async findByUserId(userId: string) {
    return prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } });
  }
  async updateMany(where: any, data: any) {
    return prisma.notification.updateMany({ where, data });
  }

  async delete(id: string) {
    return prisma.notification.delete({ where: { id } });
  }

  async findById(id: string) { return prisma.notification.findUnique({ where: { id } }); }
  async create(data: any) { return prisma.notification.create({ data }); }
  async update(id: string, data: any) { return prisma.notification.update({ where: { id }, data }); }
}

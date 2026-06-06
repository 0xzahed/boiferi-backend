import { prisma } from '../utils/prisma';

export class OrderRepository {
  async findMany(where: any, pagination: { page: number; limit: number }) {
    const skip = (pagination.page - 1) * pagination.limit;
    const [data, total] = await Promise.all([
      prisma.order.findMany({ where, skip, take: pagination.limit, include: { items: true, statusHistory: true }, orderBy: { createdAt: 'desc' } }),
      prisma.order.count({ where })
    ]);
    return { data, meta: { total, page: pagination.page, limit: pagination.limit, totalPages: Math.ceil(total / pagination.limit) } };
  }

  async findById(id: string) {
    return prisma.order.findUnique({ where: { id }, include: { items: true, statusHistory: true } });
  }

  async create(data: any) {
    return prisma.order.create({ data, include: { items: true } });
  }

  async updateStatus(id: string, status: string, note?: string) {
    const [order] = await prisma.$transaction([
      prisma.order.update({ where: { id }, data: { status: status as any }, include: { items: true, statusHistory: true } }),
      prisma.orderStatusHistory.create({ data: { orderId: id, status: status as any, note } })
    ]);
    return order;
  }
}

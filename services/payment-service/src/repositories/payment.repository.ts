import { prisma } from '../utils/prisma';

export class PaymentRepository {
  async findMany(where: any) {
    return prisma.payment.findMany({ where, include: { transactions: true }, orderBy: { createdAt: 'desc' } });
  }
  async findById(id: string) {
    return prisma.payment.findUnique({ where: { id }, include: { transactions: true } });
  }
  async create(data: any) {
    return prisma.payment.create({ data, include: { transactions: true } });
  }
  async updateStatus(id: string, status: string) {
    return prisma.payment.update({ where: { id }, data: { status: status as any }, include: { transactions: true } });
  }
}

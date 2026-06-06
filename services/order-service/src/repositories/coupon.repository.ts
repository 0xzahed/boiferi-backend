import { prisma } from '../utils/prisma';

export class CouponRepository {
  async findByCode(code: string) {
    return prisma.coupon.findUnique({ where: { code } });
  }

  async findById(id: string) {
    return prisma.coupon.findUnique({ where: { id } });
  }

  async findAll() {
    return prisma.coupon.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(data: any) {
    return prisma.coupon.create({ data });
  }

  async update(id: string, data: any) {
    return prisma.coupon.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.coupon.delete({ where: { id } });
  }
}

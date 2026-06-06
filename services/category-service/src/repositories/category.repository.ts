import { prisma } from '../utils/prisma';

export class CategoryRepository {
  async findMany() { return prisma.category.findMany({ where: { isActive: true }, include: { children: true } }); }
  async findById(id: string) { return prisma.category.findUnique({ where: { id }, include: { children: true, parent: true } }); }
  async create(data: any) { return prisma.category.create({ data }); }
  async update(id: string, data: any) { return prisma.category.update({ where: { id }, data }); }
  async delete(id: string) { return prisma.category.update({ where: { id }, data: { isActive: false } }); }
}

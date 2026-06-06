import { prisma } from '../utils/prisma';

export class ReviewRepository {
  async findByBookId(bookId: string) { return prisma.review.findMany({ where: { bookId } }); }
  async findById(id: string) { return prisma.review.findUnique({ where: { id } }); }
  async findByUserAndBook(userId: string, bookId: string) { return prisma.review.findUnique({ where: { bookId_userId: { bookId, userId } } }); }
  async create(data: any) { return prisma.review.create({ data }); }
  async update(id: string, data: any) { return prisma.review.update({ where: { id }, data }); }
  async delete(id: string) { return prisma.review.delete({ where: { id } }); }
  async getAverageRating(bookId: string) {
    const result = await prisma.review.aggregate({ where: { bookId }, _avg: { rating: true }, _count: { rating: true } });
    return { average: result._avg.rating || 0, count: result._count.rating };
  }

  async findAll() {
    return prisma.review.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async updateStatus(id: string, status: string) {
    return prisma.review.update({ where: { id }, data: { status: status as any } });
  }
}

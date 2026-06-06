import { prisma } from '../utils/prisma';

export class BookRepository {
  async findMany(filters: { page: number; limit: number; category?: string; search?: string }) {
    const where: any = { isActive: true };
    if (filters.category) where.categoryId = filters.category;
    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } }
      ];
    }

    const skip = (filters.page - 1) * filters.limit;
    const [data, total] = await Promise.all([
      prisma.book.findMany({ where, skip, take: filters.limit, include: { author: true, publisher: true, category: true } }),
      prisma.book.count({ where })
    ]);

    return {
      data,
      meta: { total, page: filters.page, limit: filters.limit, totalPages: Math.ceil(total / filters.limit) }
    };
  }

  async search(query: string, filters: any) {
    return this.findMany({ page: Number(filters.page || 1), limit: Number(filters.limit || 20), search: query });
  }

  async findById(id: string) {
    return prisma.book.findUnique({ where: { id }, include: { author: true, publisher: true, category: true, inventory: true } });
  }

  async create(data: any) {
    const { stock, ...bookData } = data;
    const book = await prisma.book.create({ data: bookData });
    if (stock !== undefined) {
      await prisma.inventory.create({ data: { bookId: book.id, quantity: stock } });
    }
    return this.findById(book.id);
  }

  async update(id: string, data: any) {
    const { stock, ...bookData } = data;
    const book = await prisma.book.update({ where: { id }, data: bookData });
    if (stock !== undefined) {
      await prisma.inventory.upsert({ where: { bookId: id }, update: { quantity: stock }, create: { bookId: id, quantity: stock } });
    }
    return this.findById(book.id);
  }

  async delete(id: string) {
    return prisma.book.update({ where: { id }, data: { isActive: false } });
  }

  async findAllAuthors() {
    return prisma.author.findMany();
  }

  async createAuthor(data: any) {
    return prisma.author.create({ data });
  }

  async findAllPublishers() {
    return prisma.publisher.findMany();
  }

  async createPublisher(data: any) {
    return prisma.publisher.create({ data });
  }

  async findSimilar(id: string, categoryId: string, authorId: string) {
    return prisma.book.findMany({
      where: {
        id: { not: id },
        isActive: true,
        OR: [
          { categoryId },
          { authorId }
        ]
      },
      take: 6,
      include: { author: true, category: true }
    });
  }
}

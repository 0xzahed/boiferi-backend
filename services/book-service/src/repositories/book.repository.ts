import { prisma } from '../utils/prisma';
import { BadRequestException, httpClient, logger, NotFoundException } from '@boiferi/shared';

export class BookRepository {
  async findMany(filters: { page: number; limit: number; category?: string; search?: string; featured?: boolean; bestseller?: boolean; newArrival?: boolean }) {
    const where: any = { isActive: true };
    if (filters.category) where.categoryId = filters.category;
    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } }
      ];
    }
    if (filters.featured !== undefined) where.isFeatured = filters.featured;
    if (filters.bestseller !== undefined) where.bestseller = filters.bestseller;
    if (filters.newArrival !== undefined) where.newArrival = filters.newArrival;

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

  async findAllForAdmin(filters: { page: number; limit: number; category?: string; search?: string }) {
    const where: any = {};
    if (filters.category) where.categoryId = filters.category;
    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { isbn: { contains: filters.search, mode: 'insensitive' } },
        { author: { name: { contains: filters.search, mode: 'insensitive' } } }
      ];
    }

    const skip = (filters.page - 1) * filters.limit;
    const [data, total] = await Promise.all([
      prisma.book.findMany({
        where,
        skip,
        take: filters.limit,
        include: { author: true, publisher: true, category: true, inventory: true },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.book.count({ where })
    ]);

    return {
      data,
      meta: { total, page: filters.page, limit: filters.limit, totalPages: Math.ceil(total / filters.limit) }
    };
  }

  async search(query: string, filters: any) {
    return this.findMany({
      page: Number(filters.page || 1),
      limit: Number(filters.limit || 20),
      search: query,
      featured: filters.featured === 'true' ? true : filters.featured === 'false' ? false : undefined,
      bestseller: filters.bestseller === 'true' ? true : filters.bestseller === 'false' ? false : undefined,
      newArrival: filters.newArrival === 'true' ? true : filters.newArrival === 'false' ? false : undefined,
    });
  }

  async findById(id: string) {
    return prisma.book.findUnique({ where: { id }, include: { author: true, publisher: true, category: true, inventory: true } });
  }

  async create(data: any) {
    const { stock, authorName, publisherName, ...bookData } = data;

    // Title is the only required field from the admin panel.
    if (!bookData.title || String(bookData.title).trim() === '') {
      throw new BadRequestException('Title is required to create a book');
    }

    // Price is required by the schema; default to 0 when missing/empty/invalid.
    if (bookData.price === undefined || bookData.price === null || bookData.price === '' || isNaN(Number(bookData.price))) {
      bookData.price = 0;
    }

    // ISBN is optional; treat empty string and the literal "null" as absent (null)
    // so the unique constraint isn't violated.
    if (bookData.isbn !== undefined) {
      const trimmed = String(bookData.isbn).trim();
      if (trimmed === '' || trimmed.toLowerCase() === 'null') {
        bookData.isbn = null;
      }
    }

    if (!bookData.authorId) {
      const name = (authorName && authorName.trim()) || 'Unknown Author';
      const existing = await prisma.author.findFirst({ where: { name } });
      if (existing) {
        bookData.authorId = existing.id;
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
        const author = await prisma.author.create({ data: { name, slug } });
        bookData.authorId = author.id;
      }
    }

    // Category is required by the schema; auto-create/reuse an "Uncategorized" category when missing.
    if (!bookData.categoryId) {
      const defaultName = 'Uncategorized';
      const existingCat = await prisma.category.findFirst({ where: { name: defaultName } });
      if (existingCat) {
        bookData.categoryId = existingCat.id;
      } else {
        const catSlug = 'uncategorized-' + Date.now().toString(36);
        const category = await prisma.category.create({ data: { name: defaultName, slug: catSlug } });
        bookData.categoryId = category.id;
      }
    }

    if (!bookData.publisherId && publisherName) {
      const existingPub = await prisma.publisher.findFirst({ where: { name: publisherName } });
      if (existingPub) {
        bookData.publisherId = existingPub.id;
      } else {
        const pubSlug = publisherName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
        const publisher = await prisma.publisher.create({ data: { name: publisherName, slug: pubSlug } });
        bookData.publisherId = publisher.id;
      }
    }

    await this.ensureCategoryExists(bookData.categoryId);

    const book = await prisma.book.create({ data: bookData });
    if (stock !== undefined) {
      await prisma.inventory.create({ data: { bookId: book.id, quantity: stock } });
    }
    return this.findById(book.id);
  }

  async update(id: string, data: any) {
    const { stock, authorName, publisherName, ...bookData } = data;

    // Normalize ISBN: treat empty string and the literal string "null" as absent
    // so the unique constraint isn't violated. (Frontend may send "null" when the
    // field was null and got stringified by FormData.)
    if (bookData.isbn !== undefined) {
      const trimmed = String(bookData.isbn).trim();
      if (trimmed === '' || trimmed.toLowerCase() === 'null') {
        bookData.isbn = null;
      }
    }

    if (authorName && !bookData.authorId) {
      const existing = await prisma.author.findFirst({ where: { name: authorName } });
      if (existing) {
        bookData.authorId = existing.id;
      } else {
        const slug = authorName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
        const author = await prisma.author.create({ data: { name: authorName, slug } });
        bookData.authorId = author.id;
      }
    }

    if (publisherName && !bookData.publisherId) {
      const existingPub = await prisma.publisher.findFirst({ where: { name: publisherName } });
      if (existingPub) {
        bookData.publisherId = existingPub.id;
      } else {
        const pubSlug = publisherName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
        const publisher = await prisma.publisher.create({ data: { name: publisherName, slug: pubSlug } });
        bookData.publisherId = publisher.id;
      }
    }

    await this.ensureCategoryExists(bookData.categoryId);

    const book = await prisma.book.update({ where: { id }, data: bookData });
    if (stock !== undefined) {
      await prisma.inventory.upsert({ where: { bookId: id }, update: { quantity: stock }, create: { bookId: id, quantity: stock } });
    }
    return this.findById(book.id);
  }

  /**
   * The book-service owns a denormalized copy of the categories table for FK
   * integrity. Categories are created in the category-service, so a categoryId
   * received from the admin panel may not yet exist locally. Fetch it from the
   * category-service and create a local mirror row. Idempotent — ignores
   * concurrent-create unique violations.
   */
  private async ensureCategoryExists(categoryId?: string) {
    if (!categoryId) return;
    const localCategory = await prisma.category.findUnique({ where: { id: categoryId } });
    if (localCategory) return;
    const categoryServiceUrl = process.env.CATEGORY_SERVICE_URL;
    if (!categoryServiceUrl) return;
    try {
      const response = await httpClient.get<any>(`${categoryServiceUrl}/api/v1/categories/${categoryId}`);
      const remoteCategory = (response as any).data ?? response;
      if (remoteCategory && remoteCategory.id) {
        await prisma.category.create({
          data: {
            id: remoteCategory.id,
            name: remoteCategory.name,
            slug: remoteCategory.slug,
            description: remoteCategory.description ?? null,
            parentId: remoteCategory.parentId ?? null,
            isActive: remoteCategory.isActive ?? true,
          }
        }).catch(() => {
          // Race condition: another request may have created it concurrently; ignore unique violation
        });
      }
    } catch (error: any) {
      logger.error(`Failed to sync category ${categoryId} from category-service: ${error.message}`);
    }
  }

  async delete(id: string): Promise<{ hard: boolean; book: any }> {
    const book = await prisma.book.findUnique({ where: { id } });
    if (!book) throw new NotFoundException('Book not found');

    if (book.isActive) {
      // First delete: soft-delete (mark inactive). Book stays in DB and can be restored/re-deleted.
      const updated = await prisma.book.update({ where: { id }, data: { isActive: false } });
      return { hard: false, book: updated };
    }

    // Second delete on an already-inactive book: hard-delete (remove from DB).
    await prisma.inventory.deleteMany({ where: { bookId: id } }).catch(() => { /* no inventory row */ });
    const deleted = await prisma.book.delete({ where: { id } });
    return { hard: true, book: deleted };
  }

  async updateStock(id: string, quantity: number, lowStockThreshold?: number) {
    const data: any = { quantity, lastRestockedAt: new Date() };
    if (lowStockThreshold !== undefined) data.lowStockThreshold = lowStockThreshold;
    return prisma.inventory.upsert({
      where: { bookId: id },
      update: data,
      create: { bookId: id, quantity, lowStockThreshold: lowStockThreshold ?? 5, lastRestockedAt: new Date() },
    });
  }

  async adjustStock(id: string, delta: number) {
    const existing = await prisma.inventory.findUnique({ where: { bookId: id } });
    const currentQty = existing?.quantity ?? 0;
    const newQty = Math.max(0, currentQty + delta);
    return prisma.inventory.upsert({
      where: { bookId: id },
      update: { quantity: newQty, lastRestockedAt: new Date() },
      create: { bookId: id, quantity: newQty, lowStockThreshold: 5, lastRestockedAt: new Date() },
    });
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

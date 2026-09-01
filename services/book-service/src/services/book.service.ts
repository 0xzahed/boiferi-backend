import { BookRepository } from '../repositories/book.repository';
import { NotFoundException } from '@boiferi/shared';

export class BookService {
  private readonly repository = new BookRepository();

  async listBooks(filters: { page: number; limit: number; category?: string; search?: string; featured?: boolean; bestseller?: boolean; newArrival?: boolean }) {
    return this.repository.findMany(filters);
  }

  async listAllBooksForAdmin(filters: { page: number; limit: number; category?: string; search?: string }) {
    return this.repository.findAllForAdmin(filters);
  }

  async searchBooks(query: string, filters: any) {
    return this.repository.search(query, filters);
  }

  async getBook(id: string) {
    const book = await this.repository.findById(id);
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async createBook(data: any) {
    return this.repository.create(data);
  }

  async updateBook(id: string, data: any) {
    const existing = await this.getBook(id);
    // Skip sending ISBN when it hasn't meaningfully changed. Compare normalized
    // values so null vs "null" vs "" doesn't cause a spurious unique-constraint hit.
    if (data.isbn !== undefined) {
      const normalized = String(data.isbn).trim().toLowerCase();
      const existingNorm = existing.isbn ? String(existing.isbn).trim().toLowerCase() : '';
      if (normalized === existingNorm || normalized === '' || normalized === 'null') {
        delete data.isbn;
      }
    }
    return this.repository.update(id, data);
  }

  async deleteBook(id: string) {
    // No getBook guard here — repository handles existence check and decides soft vs hard delete.
    return this.repository.delete(id);
  }

  async updateStock(id: string, quantity: number, lowStockThreshold?: number) {
    await this.getBook(id);
    return this.repository.updateStock(id, quantity, lowStockThreshold);
  }

  async getSimilarBooks(id: string) {
    const book = await this.getBook(id);
    return this.repository.findSimilar(id, book.categoryId, book.authorId);
  }

  async listAuthors() {
    return this.repository.findAllAuthors();
  }

  async createAuthor(data: any) {
    return this.repository.createAuthor(data);
  }

  async listPublishers() {
    return this.repository.findAllPublishers();
  }

  async createPublisher(data: any) {
    return this.repository.createPublisher(data);
  }

  async adjustStock(id: string, delta: number) {
    await this.getBook(id);
    return this.repository.adjustStock(id, delta);
  }
}

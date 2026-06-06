import { BookRepository } from '../repositories/book.repository';
import { NotFoundException } from '@boiferi/shared';

export class BookService {
  private readonly repository = new BookRepository();

  async listBooks(filters: { page: number; limit: number; category?: string; search?: string }) {
    return this.repository.findMany(filters);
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
    await this.getBook(id);
    return this.repository.update(id, data);
  }

  async deleteBook(id: string) {
    await this.getBook(id);
    return this.repository.delete(id);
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
}

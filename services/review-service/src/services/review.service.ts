import { ReviewRepository } from '../repositories/review.repository';
import { NotFoundException, ForbiddenException, ConflictException } from '@boiferi/shared';

export class ReviewService {
  private readonly repository = new ReviewRepository();

  async listByBook(bookId: string) { return this.repository.findByBookId(bookId); }
  async getAverageRating(bookId: string) { return this.repository.getAverageRating(bookId); }
  async createReview(userId: string, data: any) {
    const existing = await this.repository.findByUserAndBook(userId, data.bookId);
    if (existing) throw new ConflictException('You have already reviewed this book');
    return this.repository.create({ ...data, userId });
  }
  async updateReview(id: string, userId: string, data: any) {
    const review = await this.repository.findById(id);
    if (!review) throw new NotFoundException('Review not found');
    if (review.userId !== userId) throw new ForbiddenException();
    return this.repository.update(id, data);
  }
  async deleteReview(id: string, userId: string) {
    const review = await this.repository.findById(id);
    if (!review) throw new NotFoundException('Review not found');
    if (review.userId !== userId) throw new ForbiddenException();
    await this.repository.delete(id);
  }

  async listAllReviews() {
    return this.repository.findAll();
  }

  async updateReviewStatus(id: string, status: string) {
    const review = await this.repository.findById(id);
    if (!review) throw new NotFoundException('Review not found');
    return this.repository.updateStatus(id, status);
  }
}

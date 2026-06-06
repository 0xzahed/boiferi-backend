import { CategoryRepository } from '../repositories/category.repository';
import { NotFoundException } from '@boiferi/shared';

export class CategoryService {
  private readonly repository = new CategoryRepository();
  async listCategories() { return this.repository.findMany(); }
  async getCategory(id: string) {
    const category = await this.repository.findById(id);
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }
  async createCategory(data: any) { return this.repository.create(data); }
  async updateCategory(id: string, data: any) { await this.getCategory(id); return this.repository.update(id, data); }
  async deleteCategory(id: string) { await this.getCategory(id); return this.repository.delete(id); }
}

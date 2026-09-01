import { CategoryRepository } from '../repositories/category.repository';
import { NotFoundException, slugify } from '@boiferi/shared';

export class CategoryService {
  private readonly repository = new CategoryRepository();

  async listCategories() { return this.repository.findMany(); }
  async getCategory(id: string) {
    const category = await this.repository.findById(id);
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }
  async createCategory(data: any) {
    return this.repository.create(await this.withResolvedSlug(data));
  }
  async updateCategory(id: string, data: any) {
    await this.getCategory(id);
    return this.repository.update(id, await this.withResolvedSlug(data, id));
  }
  async deleteCategory(id: string) { await this.getCategory(id); return this.repository.delete(id); }

  /**
   * Ensure a non-empty, unique slug. When the caller omits slug (or sends an
   * empty string), derive it from the category name. Collisions are resolved
   * by appending `-2`, `-3`, …
   */
  private async withResolvedSlug(data: any, excludeId?: string): Promise<any> {
    const incoming = typeof data?.slug === 'string' ? data.slug.trim() : '';
    const base = incoming.length > 0 ? incoming : slugify(data?.name ?? '');
    if (base === data?.slug) return data;
    const slug = await this.uniqueSlug(base, excludeId);
    return { ...data, slug };
  }

  private async uniqueSlug(base: string, excludeId?: string): Promise<string> {
    const existing = await this.repository.findMany();
    const taken = new Set(
      existing
        .filter((c: any) => c.id !== excludeId)
        .map((c: any) => c.slug),
    );
    if (!taken.has(base)) return base;
    let n = 2;
    while (taken.has(`${base}-${n}`)) n += 1;
    return `${base}-${n}`;
  }
}

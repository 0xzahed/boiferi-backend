import { CmsRepository } from '../repositories/cms.repository';
import { NotFoundException } from '@boiferi/shared';

export class CmsService {
  private readonly repository = new CmsRepository();

  async getPage(pageKey: string) {
    const page = await this.repository.findPageByKey(pageKey);
    if (!page) throw new NotFoundException('Page not found');
    return page;
  }

  async updatePage(pageKey: string, content: any) {
    return this.repository.upsertPage(pageKey, content);
  }

  async listMedia() {
    return this.repository.findAllMedia();
  }

  async createMedia(data: any) {
    return this.repository.createMedia(data);
  }

  async deleteMedia(id: string) {
    return this.repository.deleteMedia(id);
  }
}

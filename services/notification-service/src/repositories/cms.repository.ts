import { prisma } from '../utils/prisma';

export class CmsRepository {
  async findPageByKey(pageKey: string) {
    return prisma.cmsPage.findUnique({ where: { pageKey } });
  }

  async upsertPage(pageKey: string, content: any) {
    return prisma.cmsPage.upsert({
      where: { pageKey },
      update: { content },
      create: { pageKey, content }
    });
  }

  async findAllMedia() {
    return prisma.media.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async createMedia(data: any) {
    return prisma.media.create({ data });
  }

  async deleteMedia(id: string) {
    return prisma.media.delete({ where: { id } });
  }
}

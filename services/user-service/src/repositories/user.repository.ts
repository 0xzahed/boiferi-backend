import { prisma } from '../utils/prisma';

export class UserRepository {
  async findProfileByUserId(userId: string) {
    return prisma.userProfile.findUnique({ where: { userId }, include: { addresses: true, wishlists: true } });
  }

  async createProfile(data: any) {
    return prisma.userProfile.create({ data, include: { addresses: true, wishlists: true } });
  }

  async updateProfile(id: string, data: any) {
    return prisma.userProfile.update({ where: { id }, data, include: { addresses: true, wishlists: true } });
  }

  async findAddressesByProfileId(profileId: string) {
    return prisma.address.findMany({ where: { profileId } });
  }

  async findAddressById(id: string) {
    return prisma.address.findUnique({ where: { id } });
  }

  async createAddress(profileId: string, data: any) {
    return prisma.address.create({ data: { ...data, profileId } });
  }

  async updateAddress(id: string, data: any) {
    return prisma.address.update({ where: { id }, data });
  }

  async deleteAddress(id: string) {
    return prisma.address.delete({ where: { id } });
  }

  async resetDefaultAddresses(profileId: string) {
    return prisma.address.updateMany({ where: { profileId }, data: { isDefault: false } });
  }

  async findWishlistByUserId(userId: string) {
    return prisma.wishlist.findMany({ where: { userId } });
  }

  async findWishlistItem(userId: string, bookId: string) {
    return prisma.wishlist.findUnique({ where: { userId_bookId: { userId, bookId } } });
  }

  async createWishlistItem(userId: string, bookId: string) {
    return prisma.wishlist.create({ data: { userId, bookId } });
  }

  async deleteWishlistItem(userId: string, bookId: string) {
    return prisma.wishlist.delete({ where: { userId_bookId: { userId, bookId } } });
  }

  async updatePreferences(id: string, preferences: any) {
    return prisma.userProfile.update({ where: { id }, data: { preferences } });
  }
}

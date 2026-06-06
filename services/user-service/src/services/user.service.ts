import { UserRepository } from '../repositories/user.repository';
import { NotFoundException, ConflictException } from '@boiferi/shared';

export class UserService {
  private readonly repository: UserRepository;

  constructor() {
    this.repository = new UserRepository();
  }

  async getProfile(userId: string) {
    const profile = await this.repository.findProfileByUserId(userId);
    if (!profile) {
      return await this.repository.createProfile({ userId });
    }
    return profile;
  }

  async updateProfile(userId: string, data: any) {
    const profile = await this.repository.findProfileByUserId(userId);
    if (!profile) {
      return await this.repository.createProfile({ userId, ...data });
    }
    return await this.repository.updateProfile(profile.id, data);
  }

  async getAddresses(userId: string) {
    const profile = await this.getProfile(userId);
    return this.repository.findAddressesByProfileId(profile.id);
  }

  async createAddress(userId: string, data: any) {
    const profile = await this.getProfile(userId);
    if (data.isDefault) {
      await this.repository.resetDefaultAddresses(profile.id);
    }
    return this.repository.createAddress(profile.id, data);
  }

  async updateAddress(userId: string, addressId: string, data: any) {
    const profile = await this.getProfile(userId);
    const address = await this.repository.findAddressById(addressId);
    if (!address || address.profileId !== profile.id) {
      throw new NotFoundException('Address not found');
    }
    if (data.isDefault) {
      await this.repository.resetDefaultAddresses(profile.id);
    }
    return this.repository.updateAddress(addressId, data);
  }

  async deleteAddress(userId: string, addressId: string) {
    const profile = await this.getProfile(userId);
    const address = await this.repository.findAddressById(addressId);
    if (!address || address.profileId !== profile.id) {
      throw new NotFoundException('Address not found');
    }
    await this.repository.deleteAddress(addressId);
  }

  async getWishlist(userId: string) {
    return this.repository.findWishlistByUserId(userId);
  }

  async addToWishlist(userId: string, bookId: string) {
    const existing = await this.repository.findWishlistItem(userId, bookId);
    if (existing) {
      throw new ConflictException('Book already in wishlist');
    }
    return this.repository.createWishlistItem(userId, bookId);
  }

  async removeFromWishlist(userId: string, bookId: string) {
    await this.repository.deleteWishlistItem(userId, bookId);
  }
}

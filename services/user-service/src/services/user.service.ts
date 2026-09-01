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

  async getPreferences(userId: string) {
    const profile = await this.getProfile(userId);
    return (profile as any).preferences || {};
  }

  async updatePreferences(userId: string, data: any) {
    const profile = await this.getProfile(userId);
    const currentPrefs = ((profile as any).preferences as Record<string, any>) || {};
    const newPrefs = { ...currentPrefs, ...data };
    return this.repository.updatePreferences(profile.id, newPrefs);
  }

  async updateProfile(userId: string, data: any) {
    // Split `name` into firstName/lastName (UserProfile has no `name` field)
    const { name, email, ...profileData } = data;
    if (name && !profileData.firstName && !profileData.lastName) {
      const parts = String(name).trim().split(/\s+/);
      profileData.firstName = parts[0] ?? '';
      profileData.lastName = parts.slice(1).join(' ') || null;
    }
    const profile = await this.repository.findProfileByUserId(userId);
    if (!profile) {
      return await this.repository.createProfile({ userId, ...profileData });
    }
    return await this.repository.updateProfile(profile.id, profileData);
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

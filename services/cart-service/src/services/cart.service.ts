import { CartRepository } from '../repositories/cart.repository';

export class CartService {
  private readonly repository = new CartRepository();

  async getCart(userId: string) {
    let cart = await this.repository.findByUserId(userId);
    if (!cart) cart = await this.repository.createCart(userId);
    return cart;
  }

  async addItem(userId: string, data: any) {
    const cart = await this.getCart(userId);
    return this.repository.upsertItem(cart.id, data);
  }

  async updateItem(userId: string, bookId: string, quantity: number) {
    const cart = await this.getCart(userId);
    return this.repository.updateItemQuantity(cart.id, bookId, quantity);
  }

  async removeItem(userId: string, bookId: string) {
    const cart = await this.getCart(userId);
    await this.repository.removeItem(cart.id, bookId);
  }

  async clearCart(userId: string) {
    const cart = await this.getCart(userId);
    await this.repository.clearItems(cart.id);
  }
}

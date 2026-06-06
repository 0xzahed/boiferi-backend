import { prisma } from '../utils/prisma';

export class CartRepository {
  async findByUserId(userId: string) {
    return prisma.cart.findUnique({ where: { userId }, include: { items: true } });
  }
  async createCart(userId: string) {
    return prisma.cart.create({ data: { userId }, include: { items: true } });
  }
  async upsertItem(cartId: string, data: any) {
    return prisma.cartItem.upsert({
      where: { cartId_bookId: { cartId, bookId: data.bookId } },
      update: { quantity: data.quantity, unitPrice: data.unitPrice },
      create: { cartId, bookId: data.bookId, quantity: data.quantity, unitPrice: data.unitPrice }
    });
  }
  async updateItemQuantity(cartId: string, bookId: string, quantity: number) {
    return prisma.cartItem.update({ where: { cartId_bookId: { cartId, bookId } }, data: { quantity } });
  }
  async removeItem(cartId: string, bookId: string) {
    return prisma.cartItem.delete({ where: { cartId_bookId: { cartId, bookId } } });
  }
  async clearItems(cartId: string) {
    return prisma.cartItem.deleteMany({ where: { cartId } });
  }
}

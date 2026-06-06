import { OrderRepository } from '../repositories/order.repository';
import { NotFoundException, ForbiddenException } from '@boiferi/shared';
import { v4 as uuidv4 } from 'uuid';

export class OrderService {
  private readonly repository = new OrderRepository();

  async listOrders(userId: string, role: string, pagination: { page: number; limit: number }) {
    const where = role === 'CUSTOMER' ? { userId } : {};
    return this.repository.findMany(where, pagination);
  }

  async getOrder(id: string, userId: string, role: string) {
    const order = await this.repository.findById(id);
    if (!order) throw new NotFoundException('Order not found');
    if (role === 'CUSTOMER' && order.userId !== userId) throw new ForbiddenException();
    return order;
  }

  async createOrder(userId: string, data: any) {
    const totalAmount = data.items.reduce((sum: number, item: any) => sum + (item.totalPrice || item.unitPrice * item.quantity), 0);
    const orderNumber = `ORD-${Date.now()}-${uuidv4().slice(0, 4).toUpperCase()}`;
    return this.repository.create({
      orderNumber,
      userId,
      totalAmount,
      shippingAddress: data.shippingAddress,
      billingAddress: data.billingAddress,
      notes: data.notes,
      items: { create: data.items }
    });
  }

  async updateStatus(id: string, status: string, note?: string) {
    await this.getOrder(id, '', 'SUPER_ADMIN');
    return this.repository.updateStatus(id, status, note);
  }
}

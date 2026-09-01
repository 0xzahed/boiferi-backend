import { OrderRepository } from '../repositories/order.repository';
import { NotFoundException, ForbiddenException } from '@boiferi/shared';
import { v4 as uuidv4 } from 'uuid';
import { env } from '../configs/env';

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
    const items = data.items.map((item: any) => ({
      bookId: item.bookId,
      title: item.title,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      totalPrice: item.totalPrice ?? (item.unitPrice * item.quantity),
    }));
    const totalAmount = items.reduce((sum: number, item: any) => sum + Number(item.totalPrice), 0);
    const orderNumber = `ORD-${Date.now()}-${uuidv4().slice(0, 4).toUpperCase()}`;
    const customerName = data.customerName || data.shippingAddress?.fullName || data.shippingAddress?.name || "Customer";
    const order = await this.repository.create({
      orderNumber,
      userId,
      customerName,
      totalAmount,
      shippingAddress: data.shippingAddress,
      billingAddress: data.billingAddress,
      notes: data.notes,
      items: { create: items }
    });
    // Decrease stock for each item
    for (const item of data.items) {
      try {
        await this.updateBookStock(item.bookId, -item.quantity);
      } catch (e) {
        // Log but don't fail the order
        console.error(`Failed to decrease stock for book ${item.bookId}:`, e);
      }
    }
    return order;
  }

  async updateStatus(id: string, status: string, note?: string) {
    const order = await this.getOrder(id, '', 'SUPER_ADMIN');
    const wasActive = order.status !== 'CANCELLED' && order.status !== 'REFUNDED';
    const isReturn = status === 'CANCELLED' || status === 'REFUNDED';

    const updated = await this.repository.updateStatus(id, status, note);

    // If returning/cancelling an active order, restore stock
    if (isReturn && wasActive) {
      for (const item of order.items) {
        try {
          await this.updateBookStock(item.bookId, item.quantity);
        } catch (e) {
          console.error(`Failed to restore stock for book ${item.bookId}:`, e);
        }
      }
    }

    return updated;
  }

  private async updateBookStock(bookId: string, delta: number) {
    const axios = require('axios');
    await axios.post(`${env.BOOK_SERVICE_URL}/api/v1/books/${bookId}/adjust-stock`, { delta });
  }
}

import { PaymentRepository } from '../repositories/payment.repository';
import { NotFoundException, ForbiddenException, BadRequestException } from '@boiferi/shared';

export class PaymentService {
  private readonly repository = new PaymentRepository();

  async listPayments(userId: string, role: string) {
    const where = role === 'CUSTOMER' ? { userId } : {};
    return this.repository.findMany(where);
  }

  async getPayment(id: string, userId: string, role: string) {
    const payment = await this.repository.findById(id);
    if (!payment) throw new NotFoundException('Payment not found');
    if (role === 'CUSTOMER' && payment.userId !== userId) throw new ForbiddenException();
    return payment;
  }

  async createPayment(userId: string, data: any) {
    return this.repository.create({ ...data, userId, status: 'PENDING' });
  }

  async refundPayment(id: string) {
    const payment = await this.getPayment(id, '', 'SUPER_ADMIN');
    if (payment.status !== 'COMPLETED') throw new BadRequestException('Only completed payments can be refunded');
    return this.repository.updateStatus(id, 'REFUNDED');
  }
}

import { CouponRepository } from '../repositories/coupon.repository';
import { NotFoundException, BadRequestException } from '@boiferi/shared';

export class CouponService {
  private readonly repository = new CouponRepository();

  async validateCoupon(code: string, amount: number) {
    const coupon = await this.repository.findByCode(code);
    if (!coupon || !coupon.active) {
      throw new BadRequestException('Invalid or inactive coupon');
    }
    if (coupon.expiresAt && new Date() > coupon.expiresAt) {
      throw new BadRequestException('Coupon has expired');
    }
    if (coupon.minSpend && amount < Number(coupon.minSpend)) {
      throw new BadRequestException(`Minimum spend of ${coupon.minSpend} required`);
    }
    let discount = 0;
    if (coupon.type === 'PERCENT') {
      discount = (amount * Number(coupon.value)) / 100;
    } else {
      discount = Number(coupon.value);
    }
    return { valid: true, coupon, discount: Math.min(discount, amount) };
  }

  async listCoupons() {
    return this.repository.findAll();
  }

  async createCoupon(data: any) {
    return this.repository.create(data);
  }

  async updateCoupon(id: string, data: any) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException('Coupon not found');
    return this.repository.update(id, data);
  }

  async deleteCoupon(id: string) {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException('Coupon not found');
    return this.repository.delete(id);
  }
}

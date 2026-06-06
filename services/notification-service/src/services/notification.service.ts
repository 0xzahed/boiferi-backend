import { NotificationRepository } from '../repositories/notification.repository';
import { NotFoundException } from '@boiferi/shared';
import { env } from '../configs/env';
import nodemailer from 'nodemailer';

export class NotificationService {
  private readonly repository = new NotificationRepository();
  private readonly transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
  });

  async listByUser(userId: string) { return this.repository.findByUserId(userId); }
  async markAsRead(id: string, userId: string) {
    const notification = await this.repository.findById(id);
    if (!notification || notification.userId !== userId) throw new NotFoundException('Notification not found');
    return this.repository.update(id, { isRead: true });
  }
  async createNotification(data: any) { return this.repository.create(data); }
  async sendEmail(data: any) {
    await this.transporter.sendMail({
      from: env.SMTP_FROM,
      to: data.to,
      subject: data.subject,
      text: data.text,
      html: data.html
    });
    return { sent: true };
  }
  async markAllAsRead(userId: string) {
    return this.repository.updateMany({ userId, isRead: false }, { isRead: true });
  }
  async dismissNotification(id: string, userId: string) {
    const notification = await this.repository.findById(id);
    if (!notification || notification.userId !== userId) throw new NotFoundException('Notification not found');
    return this.repository.delete(id);
  }
}
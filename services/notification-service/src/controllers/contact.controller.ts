import { Request, Response, NextFunction } from 'express';
import { ContactService } from '../services/contact.service';
import { ApiResponse } from '@boiferi/shared';

export class ContactController {
  private readonly service = new ContactService();

  submitContact = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await this.service.submitContact(req.body);
      res.status(201).json(ApiResponse.success(contact, 'Contact submitted', 201));
    } catch (error) { next(error); }
  };

  listContacts = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await this.service.listContacts();
      res.status(200).json(ApiResponse.success(contacts));
    } catch (error) { next(error); }
  };

  markAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await this.service.markAsRead(req.params.id);
      res.status(200).json(ApiResponse.success(contact, 'Marked as read'));
    } catch (error) { next(error); }
  };
}

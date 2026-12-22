import express from 'express';
import { Types } from 'mongoose';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAuth, requireRole } from '../middleware/auth';
import Ticket from '../models/Ticket';

const router = express.Router();

router.get(
  '/',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (_request, response) => {
    const tickets = await Ticket.find({})
      .select(
        'subject description status category priority author book createdAt updatedAt',
      )
      .populate<{
        author: { authorId: string; name?: string } | null;
      }>('author', 'authorId name')
      .populate<{
        book: { _id: Types.ObjectId; title?: string } | null;
      }>('book', 'title')
      .lean();

    return response.status(200).json({
      tickets: tickets.map((ticket) => ({
        id: ticket._id.toString(),
        subject: ticket.subject,
        description: ticket.description,
        status: ticket.status,
        category: ticket.category,
        priority: ticket.priority,
        createdAt: ticket.createdAt,
        updatedAt: ticket.updatedAt,
        author: ticket.author
          ? {
              authorId: ticket.author.authorId,
              name: ticket.author.name ?? null,
            }
          : null,
        book: ticket.book
          ? {
              id: ticket.book._id.toString(),
              title: ticket.book.title ?? null,
            }
          : null,
      })),
    });
  }),
);

export default router;

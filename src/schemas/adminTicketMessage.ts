import { z } from 'zod';

export const adminTicketMessageSchema = z
  .object({
    content: z.string().trim().min(1),
  })
  .strict();

export type AdminTicketMessageInput = z.infer<typeof adminTicketMessageSchema>;

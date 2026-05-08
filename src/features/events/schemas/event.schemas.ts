import { z } from 'zod';

export const eventSchema = z.object({
  title: z.string().min(2, 'Title is required.'),
  description: z.string().min(10, 'Description is too short.'),
  category: z.string().min(2, 'Category is required.'),
  starts_at: z.string().refine((value) => new Date(value).getTime() > Date.now(), 'Date must be in the future.'),
  location_text: z.string().min(2, 'Location is required.'),
  price: z.coerce.number().min(0, 'Price cannot be negative.'),
  capacity: z.coerce.number().int().positive('Capacity must be positive.'),
  image_url: z.string().url().optional().or(z.literal('')),
  is_published: z.boolean().default(false),
});

export type EventInput = z.infer<typeof eventSchema>;

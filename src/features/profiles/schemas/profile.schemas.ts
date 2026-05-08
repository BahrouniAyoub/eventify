import { z } from 'zod';

export const profileSchema = z.object({
  full_name: z.string().min(2, 'Name is required.'),
  username: z.string().regex(/^[a-zA-Z0-9_]{3,24}$/, 'Use 3-24 letters, numbers, or underscores.').optional().or(z.literal('')),
  bio: z.string().max(220).optional(),
  role: z.enum(['user', 'creator', 'artist', 'organizer']),
});

export type ProfileInput = z.infer<typeof profileSchema>;

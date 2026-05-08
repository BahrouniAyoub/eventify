import { z } from 'zod';

export const bookingSchema = z.object({ event_id: z.string().uuid() });
export type BookingInput = z.infer<typeof bookingSchema>;

import { bookingSchema } from '../schemas/booking.schemas';

describe('booking schema', () => {
  it('requires a uuid event id', () => {
    expect(bookingSchema.safeParse({ event_id: 'bad-id' }).success).toBe(false);
  });
});

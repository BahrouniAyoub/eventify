import { eventSchema } from '../schemas/event.schemas';

const validEvent = {
  title: 'Future Night',
  description: 'A beautiful launch party with live music.',
  category: 'Music',
  starts_at: new Date(Date.now() + 86400000).toISOString(),
  location_text: 'Downtown',
  price: 20,
  capacity: 100,
  image_url: '',
  is_published: true,
};

describe('event schema', () => {
  it('accepts valid event input', () => {
    expect(eventSchema.safeParse(validEvent).success).toBe(true);
  });

  it('rejects negative prices and past dates', () => {
    expect(eventSchema.safeParse({ ...validEvent, price: -1, starts_at: new Date(Date.now() - 1000).toISOString() }).success).toBe(false);
  });
});

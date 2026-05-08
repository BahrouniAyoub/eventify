export const keys = {
  profile: (id?: string) => ['profile', id] as const,
  events: (search?: string) => ['events', search ?? ''] as const,
  event: (id: string) => ['event', id] as const,
  myEvents: (id?: string) => ['my-events', id] as const,
  bookings: (id?: string) => ['bookings', id] as const,
  creatorBookings: (id?: string) => ['creator-bookings', id] as const,
  comments: (eventId: string) => ['comments', eventId] as const,
  notifications: (id?: string) => ['notifications', id] as const,
};

export type ProfileRole = 'user' | 'creator' | 'artist' | 'organizer';
export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'checked_in';
export type NotificationType =
  | 'booking_created'
  | 'booking_accepted'
  | 'booking_rejected'
  | 'ticket_checked_in';

export type Profile = {
  id: string;
  email: string;
  full_name: string;
  username: string | null;
  bio: string | null;
  avatar_url: string | null;
  role: ProfileRole;
  created_at: string;
  updated_at: string;
};

export type Event = {
  id: string;
  creator_id: string;
  title: string;
  description: string;
  category: string;
  starts_at: string;
  ends_at: string | null;
  location_text: string;
  latitude: number | null;
  longitude: number | null;
  price: number;
  capacity: number;
  booked_count: number;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type Booking = {
  id: string;
  event_id: string;
  user_id: string;
  status: BookingStatus;
  booking_code: string | null;
  checked_in_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Comment = {
  id: string;
  event_id: string;
  user_id: string;
  body: string;
  created_at: string;
  updated_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  actor_id: string | null;
  event_id: string | null;
  booking_id: string | null;
  type: NotificationType;
  title: string;
  body: string;
  read_at: string | null;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: { Row: Profile; Insert: Partial<Profile>; Update: Partial<Profile> };
      events: { Row: Event; Insert: Partial<Event>; Update: Partial<Event> };
      bookings: { Row: Booking; Insert: Partial<Booking>; Update: Partial<Booking> };
      comments: { Row: Comment; Insert: Partial<Comment>; Update: Partial<Comment> };
      event_likes: {
        Row: { event_id: string; user_id: string; created_at: string };
        Insert: { event_id: string; user_id: string };
        Update: never;
      };
      event_saves: {
        Row: { event_id: string; user_id: string; created_at: string };
        Insert: { event_id: string; user_id: string };
        Update: never;
      };
      notifications: { Row: Notification; Insert: Partial<Notification>; Update: Partial<Notification> };
    };
    Functions: {
      create_booking_secure: { Args: { p_event_id: string }; Returns: Booking };
      update_booking_status_secure: {
        Args: { p_booking_id: string; p_status: BookingStatus };
        Returns: Booking;
      };
      check_in_booking_secure: { Args: { p_booking_code: string }; Returns: Booking };
    };
  };
};

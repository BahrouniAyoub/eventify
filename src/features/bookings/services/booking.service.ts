import { supabase } from '@/lib/supabase/client';
import type { BookingStatus } from '@/types/database';

export async function bookEvent(eventId: string) {
  const { data, error } = await supabase.rpc('create_booking_secure', { p_event_id: eventId });
  if (error) throw error;
  return data;
}

export async function listBookings(userId: string) {
  const { data, error } = await supabase.from('bookings').select('*, events(*)').eq('user_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function listCreatorBookings() {
  const { data, error } = await supabase.from('bookings').select('*, events!inner(*)').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function updateBookingStatus(bookingId: string, status: BookingStatus) {
  const { data, error } = await supabase.rpc('update_booking_status_secure', { p_booking_id: bookingId, p_status: status });
  if (error) throw error;
  return data;
}

export async function checkInBooking(code: string) {
  const { data, error } = await supabase.rpc('check_in_booking_secure', { p_booking_code: code });
  if (error) throw error;
  return data;
}

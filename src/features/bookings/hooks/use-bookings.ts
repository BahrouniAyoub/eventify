import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/auth-provider';
import { keys } from '@/lib/query/keys';
import type { BookingStatus } from '@/types/database';

import { bookEvent, checkInBooking, listBookings, listCreatorBookings, updateBookingStatus } from '../services/booking.service';

export function useBookEvent() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: bookEvent, onSuccess: () => qc.invalidateQueries() });
}

export function useBookings() {
  const { user } = useAuth();
  return useQuery({ queryKey: keys.bookings(user?.id), queryFn: () => listBookings(user!.id), enabled: !!user });
}

export function useCreatorBookings() {
  const { user } = useAuth();
  return useQuery({ queryKey: keys.creatorBookings(user?.id), queryFn: listCreatorBookings, enabled: !!user });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, status }: { id: string; status: BookingStatus }) => updateBookingStatus(id, status), onSuccess: () => qc.invalidateQueries() });
}

export function useCheckInBooking() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: checkInBooking, onSuccess: () => qc.invalidateQueries() });
}

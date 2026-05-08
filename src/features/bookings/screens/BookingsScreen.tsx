import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';

import { useBookings, useCreatorBookings, useUpdateBookingStatus } from '../hooks/use-bookings';

export function BookingsScreen() {
  const bookings = useBookings();
  const creatorBookings = useCreatorBookings();
  const updateStatus = useUpdateBookingStatus();
  if (bookings.isLoading) return <LoadingState />;
  return (
    <ScreenWrapper>
      <SectionHeader title="Bookings" subtitle="Your tickets and creator requests." />
      <View className="gap-4">
        {bookings.data?.length ? bookings.data.map((booking) => <AppCard key={booking.id}><View className="gap-3"><Badge label={booking.status} /><Text className="text-xl font-black text-white">{booking.events?.title ?? 'Event'}</Text><Text className="text-slate-400">{booking.events?.location_text}</Text>{booking.booking_code ? <AppButton title="Show QR ticket" onPress={() => router.push(`/bookings/${booking.id}`)} /> : null}</View></AppCard>) : <EmptyState title="No bookings" body="Book an event to see tickets here." />}
      </View>
      <SectionHeader title="Creator requests" subtitle="Accept or reject guests for your events." />
      <View className="gap-4">
        {creatorBookings.data?.map((booking) => <AppCard key={booking.id}><View className="gap-3"><Text className="font-black text-white">{booking.events?.title}</Text><Badge label={booking.status} />{booking.status === 'pending' ? <View className="flex-row gap-3"><AppButton title="Accept" onPress={() => updateStatus.mutate({ id: booking.id, status: 'confirmed' })} /><AppButton title="Reject" variant="secondary" onPress={() => updateStatus.mutate({ id: booking.id, status: 'rejected' })} /></View> : null}</View></AppCard>)}
      </View>
    </ScreenWrapper>
  );
}

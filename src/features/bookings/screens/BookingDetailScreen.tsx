import { useLocalSearchParams } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppCard } from '@/components/ui/AppCard';
import { LoadingState } from '@/components/ui/LoadingState';

import { useBookings } from '../hooks/use-bookings';

export function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const bookings = useBookings();
  if (bookings.isLoading) return <LoadingState />;
  const booking = bookings.data?.find((item) => item.id === id);
  if (!booking) return null;
  return (
    <ScreenWrapper>
      <View className="items-center gap-6 pt-10">
        <Text className="text-4xl font-black text-white">QR Ticket</Text>
        <AppCard><View className="rounded-3xl bg-white p-5"><QRCode value={booking.booking_code ?? booking.id} size={240} /></View></AppCard>
        <Text className="text-center text-slate-300">Show this ticket at the entrance. Code: {booking.booking_code}</Text>
      </View>
    </ScreenWrapper>
  );
}

import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { EventCard } from '@/components/cards/EventCard';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useAuth } from '@/features/auth/auth-provider';

import { useEvents } from '../hooks/use-events';

export function HomeScreen() {
  const { profile } = useAuth();
  const { data, isLoading } = useEvents();
  if (isLoading) return <LoadingState />;
  return (
    <ScreenWrapper>
      <View className="gap-5">
        <Text className="text-slate-400">Hello {profile?.full_name || 'there'}</Text>
        <Text className="text-4xl font-black text-white">Find your next unforgettable event.</Text>
        <SectionHeader title="Featured" subtitle="Freshly published events near the culture." />
        {data?.length ? data.slice(0, 5).map((event) => <EventCard key={event.id} event={event} onPress={() => router.push(`/events/${event.id}`)} />) : <EmptyState title="No events yet" body="Creators can publish events from the Create tab." />}
      </View>
    </ScreenWrapper>
  );
}

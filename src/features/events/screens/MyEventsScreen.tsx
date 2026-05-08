import { router } from 'expo-router';
import { View } from 'react-native';

import { EventCard } from '@/components/cards/EventCard';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';

import { useMyEvents } from '../hooks/use-events';

export function MyEventsScreen() {
  const events = useMyEvents();
  if (events.isLoading) return <LoadingState />;
  return (
    <ScreenWrapper>
      <SectionHeader title="My events" subtitle="Drafts, published events, and creator controls." />
      <View className="gap-4">
        {events.data?.length ? events.data.map((event) => <EventCard key={event.id} event={event} onPress={() => router.push(`/events/${event.id}/edit`)} />) : <EmptyState title="No events" body="Create your first event from the Create tab." />}
      </View>
    </ScreenWrapper>
  );
}

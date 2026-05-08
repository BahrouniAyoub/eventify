import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { EventCard } from '@/components/cards/EventCard';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppInput } from '@/components/ui/AppInput';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';

import { useEvents } from '../hooks/use-events';

export function ExploreScreen() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useEvents(search);
  return (
    <ScreenWrapper>
      <SectionHeader title="Explore" subtitle="Search by title, category, or location." />
      <AppInput label="Search" value={search} onChangeText={setSearch} />
      <View className="mt-5 gap-4">
        {isLoading ? <LoadingState /> : data?.length ? data.map((event) => <EventCard key={event.id} event={event} onPress={() => router.push(`/events/${event.id}`)} />) : <EmptyState title="Nothing found" body="Try another search or check back soon." />}
      </View>
    </ScreenWrapper>
  );
}

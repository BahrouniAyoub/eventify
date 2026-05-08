import { Image, Pressable, Text, View } from 'react-native';

import { Badge } from '@/components/ui/Badge';
import type { Event } from '@/types/database';

export function EventCard({ event, onPress }: { event: Event; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} className="overflow-hidden rounded-4xl border border-white/10 bg-white/10">
      <View className="h-44 bg-white/10">
        {event.image_url ? <Image source={{ uri: event.image_url }} className="h-full w-full" /> : null}
      </View>
      <View className="gap-3 p-4">
        <View className="flex-row items-center justify-between">
          <Badge label={event.category} />
          <Text className="font-bold text-mint">{event.price > 0 ? `$${event.price}` : 'Free'}</Text>
        </View>
        <Text className="text-xl font-black text-white">{event.title}</Text>
        <Text className="text-slate-400">{new Date(event.starts_at).toLocaleString()}</Text>
        <Text className="text-slate-300">{event.location_text}</Text>
        <Text className="text-xs text-slate-500">
          {event.booked_count}/{event.capacity} booked
        </Text>
      </View>
    </Pressable>
  );
}

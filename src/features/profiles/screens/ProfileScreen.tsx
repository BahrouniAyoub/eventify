import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { ProfileAvatar } from '@/components/ProfileAvatar';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppCard } from '@/components/ui/AppCard';
import { Badge } from '@/components/ui/Badge';
import { EventCard } from '@/components/cards/EventCard';
import { useAuth } from '@/features/auth/auth-provider';
import { useMyEvents } from '@/features/events/hooks/use-events';

export function ProfileScreen() {
  const { profile, signOut } = useAuth();
  const myEvents = useMyEvents();
  return (
    <ScreenWrapper>
      <View className="gap-5">
        <AppCard><View className="gap-4"><ProfileAvatar uri={profile?.avatar_url} name={profile?.full_name} size={82} /><Text className="text-3xl font-black text-white">{profile?.full_name || 'Complete profile'}</Text><Badge label={profile?.role ?? 'user'} /><Text className="text-slate-300">{profile?.bio ?? 'Tell people what you love.'}</Text><View className="flex-row flex-wrap gap-3"><AppButton title="Edit profile" onPress={() => router.push('/profile/edit')} /><AppButton title="Settings" variant="secondary" onPress={() => router.push('/settings')} /><AppButton title="Notifications" variant="secondary" onPress={() => router.push('/notifications')} /><AppButton title="Scanner" variant="secondary" onPress={() => router.push('/scanner')} /></View></View></AppCard>
        <Text className="text-2xl font-black text-white">My events</Text>
        {myEvents.data?.map((event) => <EventCard key={event.id} event={event} onPress={() => router.push(`/events/${event.id}`)} />)}
        <AppButton title="Log out" variant="ghost" onPress={signOut} />
      </View>
    </ScreenWrapper>
  );
}

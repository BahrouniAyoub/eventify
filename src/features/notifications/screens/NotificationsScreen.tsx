import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppCard } from '@/components/ui/AppCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';

import { useNotifications } from '../hooks/use-notifications';

export function NotificationsScreen() {
  const notifications = useNotifications();
  if (notifications.isLoading) return <LoadingState />;
  return (
    <ScreenWrapper>
      <SectionHeader title="Notifications" subtitle="Booking and ticket updates." />
      <View className="gap-4">
        {notifications.data?.length ? notifications.data.map((item) => <AppCard key={item.id}><Text className="font-black text-white">{item.title}</Text><Text className="mt-2 text-slate-300">{item.body}</Text><Text className="mt-2 text-xs text-slate-500">{new Date(item.created_at).toLocaleString()}</Text></AppCard>) : <EmptyState title="All quiet" body="Important booking activity will appear here." />}
      </View>
    </ScreenWrapper>
  );
}

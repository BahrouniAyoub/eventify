import { useQuery } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/auth-provider';
import { keys } from '@/lib/query/keys';

import { listNotifications } from '../services/notification.service';

export function useNotifications() {
  const { user } = useAuth();
  return useQuery({ queryKey: keys.notifications(user?.id), queryFn: () => listNotifications(user!.id), enabled: !!user });
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/auth-provider';
import { keys } from '@/lib/query/keys';

import { getProfile, updateProfile } from '../services/profile.service';

export function useProfile() {
  const { user } = useAuth();
  return useQuery({ queryKey: keys.profile(user?.id), queryFn: () => getProfile(user!.id), enabled: !!user });
}

export function useUpdateProfile() {
  const { user, refreshProfile } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: Parameters<typeof updateProfile>[1]) => updateProfile(user!.id, input),
    onSuccess: async () => {
      await refreshProfile();
      await queryClient.invalidateQueries({ queryKey: keys.profile(user?.id) });
    },
  });
}

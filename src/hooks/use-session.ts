import { useAuth } from '@/features/auth/auth-provider';

export function useSession() {
  return useAuth();
}

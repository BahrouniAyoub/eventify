import { Redirect } from 'expo-router';

import { LoadingState } from '@/components/ui/LoadingState';
import { useAuth } from '@/features/auth/auth-provider';

export default function Index() {
  const { session, isLoading } = useAuth();
  if (isLoading) return <LoadingState />;
  return <Redirect href={session ? '/(tabs)' : '/onboarding'} />;
}

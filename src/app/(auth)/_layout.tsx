import { Redirect, Stack } from 'expo-router';

import { LoadingState } from '@/components/ui/LoadingState';
import { useAuth } from '@/features/auth/auth-provider';

export default function AuthLayout() {
  const { session, isLoading } = useAuth();
  if (isLoading) return <LoadingState />;
  if (session) return <Redirect href="/(tabs)" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}

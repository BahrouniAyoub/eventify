import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';

export function OnboardingScreen() {
  return (
    <ScreenWrapper scroll={false}>
      <View className="flex-1 justify-between py-8">
        <View className="mt-10 gap-5">
          <Text className="text-6xl font-black text-white">Eventify</Text>
          <Text className="text-2xl font-bold text-violet-100">Discover nights worth remembering.</Text>
          <Text className="text-lg leading-7 text-slate-300">
            Browse premium events, book your spot, and unlock a secure QR ticket. Creators can publish, manage bookings, and check in guests.
          </Text>
        </View>
        <View className="gap-3">
          <AppButton title="Create account" onPress={() => router.push('/(auth)/signup')} />
          <AppButton title="I already have an account" variant="secondary" onPress={() => router.push('/(auth)/login')} />
        </View>
      </View>
    </ScreenWrapper>
  );
}

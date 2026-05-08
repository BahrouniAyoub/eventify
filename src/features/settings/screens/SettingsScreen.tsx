import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppCard } from '@/components/ui/AppCard';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function SettingsScreen() {
  return (
    <ScreenWrapper>
      <SectionHeader title="Settings" subtitle="Production-ready foundations are in place." />
      <View className="gap-4">
        <AppCard><Text className="font-black text-white">Dark mode ready</Text><Text className="mt-2 text-slate-300">The visual system uses dark-first tokens and can be expanded with user theme preferences.</Text></AppCard>
        <AppCard><Text className="font-black text-white">Secure auth</Text><Text className="mt-2 text-slate-300">Sessions persist in SecureStore. No service-role keys belong in the app.</Text></AppCard>
      </View>
    </ScreenWrapper>
  );
}

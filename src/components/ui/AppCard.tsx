import { PropsWithChildren } from 'react';
import { View } from 'react-native';

export function AppCard({ children }: PropsWithChildren) {
  return <View className="rounded-4xl border border-white/10 bg-white/10 p-4 shadow-lg">{children}</View>;
}

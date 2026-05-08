import { Text, View } from 'react-native';

export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View className="mb-3 mt-6">
      <Text className="text-2xl font-black text-white">{title}</Text>
      {subtitle ? <Text className="mt-1 text-slate-400">{subtitle}</Text> : null}
    </View>
  );
}

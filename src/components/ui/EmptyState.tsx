import { Text, View } from 'react-native';

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <View className="items-center rounded-4xl border border-white/10 bg-white/10 p-8">
      <Text className="text-xl font-black text-white">{title}</Text>
      <Text className="mt-2 text-center text-slate-400">{body}</Text>
    </View>
  );
}

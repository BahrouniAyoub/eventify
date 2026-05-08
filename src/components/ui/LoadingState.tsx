import { ActivityIndicator, Text, View } from 'react-native';

export function LoadingState({ label = 'Loading Eventify...' }: { label?: string }) {
  return (
    <View className="flex-1 items-center justify-center gap-4 p-8">
      <ActivityIndicator color="#8B5CF6" size="large" />
      <Text className="text-slate-300">{label}</Text>
    </View>
  );
}

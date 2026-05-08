import { Text, View } from 'react-native';

import { AppButton } from './AppButton';

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View className="items-center gap-4 rounded-4xl border border-rose-400/20 bg-rose-500/10 p-8">
      <Text className="text-center text-rose-100">{message}</Text>
      {onRetry ? <AppButton title="Try again" variant="secondary" onPress={onRetry} /> : null}
    </View>
  );
}

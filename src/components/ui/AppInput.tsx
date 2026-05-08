import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & { label: string; error?: string | undefined };

export function AppInput({ label, error, ...props }: Props) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-slate-200">{label}</Text>
      <TextInput
        placeholderTextColor="#64748B"
        className="rounded-3xl border border-white/10 bg-white/10 px-4 py-4 text-white"
        {...props}
      />
      {error ? <Text className="text-sm text-rose-300">{error}</Text> : null}
    </View>
  );
}

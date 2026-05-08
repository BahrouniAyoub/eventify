import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, Pressable, Text } from 'react-native';

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  disabled?: boolean;
};

export function AppButton({ title, onPress, loading, variant = 'primary', disabled }: Props) {
  const isGhost = variant === 'ghost';
  const colors: readonly [string, string] = variant === 'danger' ? ['#F43F5E', '#FB7185'] : ['#8B5CF6', '#FB7185'];

  return (
    <Pressable disabled={disabled || loading} onPress={onPress} className="overflow-hidden rounded-3xl">
      {isGhost || variant === 'secondary' ? (
        <Text
          className={`rounded-3xl px-5 py-4 text-center font-semibold ${
            variant === 'secondary' ? 'bg-white/10 text-white' : 'text-slate-300'
          } ${disabled ? 'opacity-50' : ''}`}
        >
          {loading ? 'Loading...' : title}
        </Text>
      ) : (
        <LinearGradient colors={colors} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text className={`px-5 py-4 text-center font-bold text-white ${disabled ? 'opacity-50' : ''}`}>
            {loading ? <ActivityIndicator color="white" /> : title}
          </Text>
        </LinearGradient>
      )}
    </Pressable>
  );
}

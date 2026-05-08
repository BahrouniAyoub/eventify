import { Text } from 'react-native';

export function Badge({ label, tone = 'brand' }: { label: string; tone?: 'brand' | 'mint' | 'gold' | 'danger' }) {
  const styles = {
    brand: 'bg-brand/20 text-violet-100',
    mint: 'bg-mint/20 text-emerald-100',
    gold: 'bg-gold/20 text-amber-100',
    danger: 'bg-rose-500/20 text-rose-100',
  }[tone];
  return <Text className={`self-start rounded-full px-3 py-1 text-xs font-bold ${styles}`}>{label}</Text>;
}

import { Image, Text, View } from 'react-native';

export function ProfileAvatar({ uri, name, size = 56 }: { uri?: string | null | undefined; name?: string | undefined; size?: number }) {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return (
    <View className="items-center justify-center rounded-full bg-brand" style={{ width: size, height: size }}>
      <Text className="font-black text-white">{name?.slice(0, 1).toUpperCase() ?? 'E'}</Text>
    </View>
  );
}

import { zodResolver } from '@hookform/resolvers/zod';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useAuth } from '@/features/auth/auth-provider';
import { uploadImage } from '@/lib/supabase/storage';

import { useUpdateProfile } from '../hooks/use-profile';
import { profileSchema, type ProfileInput } from '../schemas/profile.schemas';

type EditProfileInput = ProfileInput & { avatar_url?: string | null };

export function EditProfileScreen() {
  const { profile, user } = useAuth();
  const update = useUpdateProfile();
  const { control, handleSubmit, setValue, watch, formState } = useForm<EditProfileInput>({ resolver: zodResolver(profileSchema), defaultValues: { full_name: profile?.full_name ?? '', username: profile?.username ?? '', bio: profile?.bio ?? '', role: profile?.role ?? 'user', avatar_url: profile?.avatar_url ?? null } });
  async function pickAvatar() { const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.85 }); if (!result.canceled && user) setValue('avatar_url', await uploadImage({ bucket: 'avatars', ownerId: user.id, uri: result.assets[0]!.uri })); }
  const submit = handleSubmit(async (values) => { await update.mutateAsync(values); router.back(); });
  return (
    <ScreenWrapper>
      <SectionHeader title="Edit profile" subtitle="Roles unlock creator tools." />
      <View className="gap-4">
        <Controller control={control} name="full_name" render={({ field, fieldState }) => <AppInput label="Name" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="username" render={({ field, fieldState }) => <AppInput label="Username" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="bio" render={({ field, fieldState }) => <AppInput label="Bio" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="role" render={({ field }) => <View className="gap-2"><Text className="font-semibold text-slate-200">Role</Text><View className="flex-row flex-wrap gap-2">{(['user','creator','artist','organizer'] as const).map((role) => <AppButton key={role} title={role} variant={field.value === role ? 'primary' : 'secondary'} onPress={() => field.onChange(role)} />)}</View></View>} />
        <AppButton title={watch('avatar_url') ? 'Replace avatar' : 'Upload avatar'} variant="secondary" onPress={pickAvatar} />
        <AppButton title="Save profile" onPress={submit} loading={formState.isSubmitting || update.isPending} />
      </View>
    </ScreenWrapper>
  );
}

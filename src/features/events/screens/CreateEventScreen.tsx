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
import { safeErrorMessage } from '@/lib/errors/app-error';
import { uploadImage } from '@/lib/supabase/storage';

import { eventSchema, type EventInput } from '../schemas/event.schemas';
import { useCreateEvent } from '../hooks/use-events';

const defaults: EventInput = { title: '', description: '', category: '', starts_at: new Date(Date.now() + 86400000).toISOString(), location_text: '', price: 0, capacity: 50, image_url: '', is_published: false };

export function CreateEventScreen() {
  const { profile, user } = useAuth();
  const create = useCreateEvent();
  const { control, handleSubmit, setValue, setError, watch, formState } = useForm<EventInput>({ resolver: zodResolver(eventSchema), defaultValues: defaults });
  const canCreate = profile?.role && profile.role !== 'user';

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.85 });
    if (!result.canceled && user) setValue('image_url', await uploadImage({ bucket: 'event-images', ownerId: user.id, uri: result.assets[0]!.uri }));
  }

  const submit = handleSubmit(async (values) => {
    try { const event = await create.mutateAsync(values); router.replace(`/events/${event.id}`); } catch (error) { setError('root', { message: safeErrorMessage(error) }); }
  });

  if (!canCreate) return <ScreenWrapper><SectionHeader title="Creator access" subtitle="Choose creator, artist, or organizer in your profile to publish events." /></ScreenWrapper>;

  return (
    <ScreenWrapper>
      <SectionHeader title="Create event" subtitle="Publish when you are ready. Drafts stay private." />
      <View className="gap-4">
        <Controller control={control} name="title" render={({ field, fieldState }) => <AppInput label="Title" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="description" render={({ field, fieldState }) => <AppInput label="Description" multiline value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="category" render={({ field, fieldState }) => <AppInput label="Category" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="starts_at" render={({ field, fieldState }) => <AppInput label="Start date ISO" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="location_text" render={({ field, fieldState }) => <AppInput label="Location" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="price" render={({ field, fieldState }) => <AppInput label="Price" keyboardType="numeric" value={String(field.value)} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <Controller control={control} name="capacity" render={({ field, fieldState }) => <AppInput label="Capacity" keyboardType="numeric" value={String(field.value)} onChangeText={field.onChange} error={fieldState.error?.message} />} />
        <AppButton title={watch('image_url') ? 'Replace image' : 'Upload image'} variant="secondary" onPress={pickImage} />
        <AppButton title="Save draft" onPress={submit} loading={formState.isSubmitting || create.isPending} />
        <AppButton title="Publish" variant="secondary" onPress={() => { setValue('is_published', true); submit(); }} />
        {formState.errors.root ? <Text className="text-rose-300">{formState.errors.root.message}</Text> : null}
      </View>
    </ScreenWrapper>
  );
}

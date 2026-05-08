import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { LoadingState } from '@/components/ui/LoadingState';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useDeleteEvent, useEvent, useUpdateEvent } from '../hooks/use-events';
import { eventSchema, type EventInput } from '../schemas/event.schemas';

function EditEventForm({ event }: { event: EventInput & { id: string } }) {
  const update = useUpdateEvent(event.id);
  const remove = useDeleteEvent();
  const { control, handleSubmit, setValue, watch, formState } = useForm<EventInput>({
    resolver: zodResolver(eventSchema),
    defaultValues: event,
  });
  const submit = handleSubmit(async (values) => {
    await update.mutateAsync(values);
    router.back();
  });
  return (
    <View className="gap-4">
      <Controller control={control} name="title" render={({ field, fieldState }) => <AppInput label="Title" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="description" render={({ field, fieldState }) => <AppInput label="Description" multiline value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="category" render={({ field, fieldState }) => <AppInput label="Category" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="starts_at" render={({ field, fieldState }) => <AppInput label="Start date ISO" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="location_text" render={({ field, fieldState }) => <AppInput label="Location" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="price" render={({ field, fieldState }) => <AppInput label="Price" keyboardType="numeric" value={String(field.value)} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <Controller control={control} name="capacity" render={({ field, fieldState }) => <AppInput label="Capacity" keyboardType="numeric" value={String(field.value)} onChangeText={field.onChange} error={fieldState.error?.message} />} />
      <AppButton title="Save changes" onPress={submit} loading={formState.isSubmitting || update.isPending} />
      <AppButton title={watch('is_published') ? 'Set unpublished' : 'Set published'} variant="secondary" onPress={() => setValue('is_published', !watch('is_published'))} />
      <AppButton title="Delete event" variant="danger" onPress={async () => { await remove.mutateAsync(event.id); router.replace('/events/my'); }} loading={remove.isPending} />
    </View>
  );
}

export function EditEventScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = useEvent(id);
  if (event.isLoading) return <LoadingState />;
  if (!event.data) return null;
  const editableEvent: EventInput & { id: string } = {
    id: event.data.id,
    title: event.data.title,
    description: event.data.description,
    category: event.data.category,
    starts_at: event.data.starts_at,
    location_text: event.data.location_text,
    price: Number(event.data.price),
    capacity: event.data.capacity,
    image_url: event.data.image_url ?? '',
    is_published: event.data.is_published,
  };
  return (
    <ScreenWrapper>
      <SectionHeader title="Manage event" subtitle={event.data.title} />
      <Text className="mb-4 text-slate-300">Update event details, publish state, or delete your event.</Text>
      <EditEventForm event={editableEvent} />
    </ScreenWrapper>
  );
}

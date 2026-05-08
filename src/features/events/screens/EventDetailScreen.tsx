import { zodResolver } from '@hookform/resolvers/zod';
import { useLocalSearchParams, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Image, Text, View } from 'react-native';

import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { Badge } from '@/components/ui/Badge';
import { LoadingState } from '@/components/ui/LoadingState';
import { useBookEvent } from '@/features/bookings/hooks/use-bookings';
import { useAddComment, useComments } from '@/features/comments/hooks/use-comments';
import { commentSchema, type CommentInput } from '@/features/comments/schemas/comment.schemas';
import { safeErrorMessage } from '@/lib/errors/app-error';

import { useEvent, useLikeEvent, useSaveEvent } from '../hooks/use-events';

export function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = useEvent(id);
  const book = useBookEvent();
  const like = useLikeEvent(id);
  const save = useSaveEvent(id);
  const comments = useComments(id);
  const addComment = useAddComment(id);
  const { control, handleSubmit, reset, setError, formState } = useForm<CommentInput>({ resolver: zodResolver(commentSchema), defaultValues: { body: '' } });
  if (event.isLoading) return <LoadingState />;
  if (!event.data) return null;
  const submitComment = handleSubmit(async ({ body }) => { try { await addComment.mutateAsync(body); reset(); } catch (error) { setError('root', { message: safeErrorMessage(error) }); } });
  return (
    <ScreenWrapper padded={false}>
      {event.data.image_url ? <Image source={{ uri: event.data.image_url }} className="h-80 w-full" /> : <View className="h-80 bg-white/10" />}
      <View className="gap-5 px-5 py-6">
        <Badge label={event.data.category} />
        <Text className="text-4xl font-black text-white">{event.data.title}</Text>
        <Text className="text-slate-300">{event.data.description}</Text>
        <Text className="font-semibold text-white">{new Date(event.data.starts_at).toLocaleString()}</Text>
        <Text className="text-slate-300">{event.data.location_text}</Text>
        <View className="flex-row gap-3"><AppButton title="Book" onPress={() => book.mutate(id)} loading={book.isPending} /><AppButton title="Like" variant="secondary" onPress={() => like.mutate()} /><AppButton title="Save" variant="secondary" onPress={() => save.mutate()} /></View>
        <AppButton title="Edit event" variant="ghost" onPress={() => router.push(`/events/${id}/edit`)} />
        <Text className="text-2xl font-black text-white">Comments</Text>
        <Controller control={control} name="body" render={({ field, fieldState }) => <AppInput label="Add comment" value={field.value} onChangeText={field.onChange} error={fieldState.error?.message ?? formState.errors.root?.message} />} />
        <AppButton title="Post comment" variant="secondary" onPress={submitComment} />
        {comments.data?.map((comment) => <Text key={comment.id} className="rounded-2xl bg-white/10 p-3 text-slate-200">{comment.body}</Text>)}
      </View>
    </ScreenWrapper>
  );
}

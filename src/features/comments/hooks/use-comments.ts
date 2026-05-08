import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/auth-provider';
import { keys } from '@/lib/query/keys';

import { addComment, listComments } from '../services/comment.service';

export function useComments(eventId: string) {
  return useQuery({ queryKey: keys.comments(eventId), queryFn: () => listComments(eventId), enabled: !!eventId });
}

export function useAddComment(eventId: string) {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({ mutationFn: (body: string) => addComment(eventId, user!.id, body), onSuccess: () => qc.invalidateQueries({ queryKey: keys.comments(eventId) }) });
}

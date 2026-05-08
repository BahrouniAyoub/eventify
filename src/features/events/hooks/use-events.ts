import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '@/features/auth/auth-provider';
import { keys } from '@/lib/query/keys';

import { createEvent, deleteEvent, getEvent, listEvents, listMyEvents, toggleEventFlag, updateEvent } from '../services/event.service';

export function useEvents(search = '') {
  return useQuery({ queryKey: keys.events(search), queryFn: () => listEvents(search) });
}

export function useEvent(id: string) {
  return useQuery({ queryKey: keys.event(id), queryFn: () => getEvent(id), enabled: !!id });
}

export function useMyEvents() {
  const { user } = useAuth();
  return useQuery({ queryKey: keys.myEvents(user?.id), queryFn: () => listMyEvents(user!.id), enabled: !!user });
}

export function useCreateEvent() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({ mutationFn: (input: Parameters<typeof createEvent>[1]) => createEvent(user!.id, input), onSuccess: () => qc.invalidateQueries({ queryKey: keys.myEvents(user?.id) }) });
}

export function useUpdateEvent(id: string) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (input: Parameters<typeof updateEvent>[1]) => updateEvent(id, input), onSuccess: () => qc.invalidateQueries() });
}

export function useDeleteEvent() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: deleteEvent, onSuccess: () => qc.invalidateQueries() });
}

export function useLikeEvent(eventId: string) {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({ mutationFn: () => toggleEventFlag('event_likes', eventId, user!.id), onSuccess: () => qc.invalidateQueries({ queryKey: keys.event(eventId) }) });
}

export function useSaveEvent(eventId: string) {
  const { user } = useAuth();
  return useMutation({ mutationFn: () => toggleEventFlag('event_saves', eventId, user!.id) });
}

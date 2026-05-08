import { supabase } from '@/lib/supabase/client';
import type { Event } from '@/types/database';

import type { EventInput } from '../schemas/event.schemas';

export async function listEvents(search = '') {
  let query = supabase.from('events').select('*').eq('is_published', true).order('starts_at');
  if (search) query = query.or(`title.ilike.%${search}%,category.ilike.%${search}%,location_text.ilike.%${search}%`);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getEvent(id: string) {
  const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
  if (error) throw error;
  return data;
}

export async function listMyEvents(userId: string) {
  const { data, error } = await supabase.from('events').select('*').eq('creator_id', userId).order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createEvent(userId: string, input: EventInput) {
  const { data, error } = await supabase
    .from('events')
    .insert({ ...input, image_url: input.image_url || null, creator_id: userId })
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateEvent(id: string, input: Partial<EventInput>) {
  const { data, error } = await supabase.from('events').update(input).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteEvent(id: string) {
  const { error } = await supabase.from('events').delete().eq('id', id);
  if (error) throw error;
}

export async function toggleEventFlag(table: 'event_likes' | 'event_saves', eventId: string, userId: string) {
  const { data } = await supabase.from(table).select('*').eq('event_id', eventId).eq('user_id', userId).maybeSingle();
  if (data) {
    const { error } = await supabase.from(table).delete().eq('event_id', eventId).eq('user_id', userId);
    if (error) throw error;
    return false;
  }
  const { error } = await supabase.from(table).insert({ event_id: eventId, user_id: userId });
  if (error) throw error;
  return true;
}

export type EventWithMeta = Event;

import { supabase } from '@/lib/supabase/client';

export async function listComments(eventId: string) {
  const { data, error } = await supabase.from('comments').select('*, profiles(full_name, avatar_url)').eq('event_id', eventId).order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function addComment(eventId: string, userId: string, body: string) {
  const { data, error } = await supabase.from('comments').insert({ event_id: eventId, user_id: userId, body }).select().single();
  if (error) throw error;
  return data;
}

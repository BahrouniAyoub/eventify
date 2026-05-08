import { supabase } from '@/lib/supabase/client';
import type { Profile } from '@/types/database';

import type { ProfileInput } from '../schemas/profile.schemas';

export async function getProfile(userId: string) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single();
  if (error) throw error;
  return data;
}

export async function updateProfile(userId: string, input: ProfileInput & { avatar_url?: string | null }) {
  const payload: Partial<Profile> = {
    full_name: input.full_name,
    username: input.username || null,
    bio: input.bio || null,
    role: input.role,
  };
  if ('avatar_url' in input) payload.avatar_url = input.avatar_url ?? null;
  const { data, error } = await supabase.from('profiles').update(payload).eq('id', userId).select().single();
  if (error) throw error;
  return data;
}

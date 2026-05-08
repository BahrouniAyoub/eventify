import { supabase } from '@/lib/supabase/client';

import type { LoginInput, SignupInput } from '../schemas/auth.schemas';

export async function login(input: LoginInput) {
  const { error } = await supabase.auth.signInWithPassword(input);
  if (error) throw error;
}

export async function signup(input: SignupInput) {
  const { error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: { data: { full_name: input.fullName } },
  });
  if (error) throw error;
}

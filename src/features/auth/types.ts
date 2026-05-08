import type { Session, User } from '@supabase/supabase-js';

import type { Profile } from '@/types/database';

export type AuthState = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

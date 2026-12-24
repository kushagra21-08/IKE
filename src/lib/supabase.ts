import { createClient } from '@supabase/supabase-js';

// Environment variables for SupraDB / Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-project-id') &&
  !supabaseAnonKey.includes('your-anon-key')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      },
    })
  : null;

/**
 * Initiates Google OAuth login via Supabase
 */
export async function signInWithGoogle() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      data: null,
      error: new Error('Supabase not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.'),
    };
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });

  return { data, error };
}

/**
 * Signs out from Supabase auth session
 */
export async function signOutSupabase() {
  if (supabase) {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Supabase sign out error:', err);
    }
  }
}

/**
 * Fetches user profile from public.profiles or public.users adhering to RLS policies
 */
export async function fetchUserProfile(userId: string) {
  if (!supabase) return null;

  try {
    // Try public.profiles first (SUPRADB architecture)
    const { data: profile, error: profileErr } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (!profileErr && profile) {
      return profile;
    }

    // Fallback to public.users (databaseschema architecture)
    const { data: userRow, error: userErr } = await supabase
      .from('users')
      .select('*')
      .eq('auth_id', userId)
      .maybeSingle();

    if (!userErr && userRow) {
      return userRow;
    }
  } catch (err) {
    console.warn('Error fetching Supabase user profile:', err);
  }

  return null;
}

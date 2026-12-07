
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
export async function ensureAnonymousSession() {
  const { data: { session }, error } =
    await supabase.auth.getSession();

  if (error) throw error;

  if (session) return session;

  const { data, error: signInError } =
    await supabase.auth.signInAnonymously();

  if (signInError) throw signInError;

  return data.session;
}
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

export const missingSupabaseConfigError =
  'Supabase configuration is missing. Check environment variables SUPABASE_URL and SUPABASE_ANON_KEY.';

export function createSupabaseClient(url: string, anonKey: string) {
  if (!url || !anonKey) {
    throw new Error(missingSupabaseConfigError);
  }

  return createClient(url, anonKey);
}

export const supabase =
  environment.supabaseUrl && environment.supabaseAnonKey
    ? createSupabaseClient(environment.supabaseUrl, environment.supabaseAnonKey)
    : null;

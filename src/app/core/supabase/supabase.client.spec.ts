import { describe, expect, it } from 'vitest';
import { createSupabaseClient } from './supabase.client';

describe('createSupabaseClient', () => {
  it('should throw when URL is missing', () => {
    expect(() => createSupabaseClient('', 'anon-key')).toThrowError(
      'Supabase configuration is missing. Check environment variables SUPABASE_URL and SUPABASE_ANON_KEY.'
    );
  });

  it('should throw when anon key is missing', () => {
    expect(() => createSupabaseClient('https://project.supabase.co', '')).toThrowError(
      'Supabase configuration is missing. Check environment variables SUPABASE_URL and SUPABASE_ANON_KEY.'
    );
  });

  it('should create client when URL and anon key are provided', () => {
    const client = createSupabaseClient('https://project.supabase.co', 'anon-key');

    expect(client).toBeTruthy();
  });
});

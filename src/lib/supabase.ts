import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const env = import.meta.env as Record<string, string | undefined>;
const url = env.VITE_SUPABASE_URL;
const anonKey = env.VITE_SUPABASE_ANON_KEY;

/**
 * Whether the public site is wired to the Supabase CMS.
 * When false, the site gracefully falls back to the built-in static content,
 * so it always renders even before the CMS is configured.
 */
export const cmsEnabled = Boolean(url && anonKey);

/** Shared anon client. `null` until env vars are provided. */
export const supabase: SupabaseClient | null = cmsEnabled
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;

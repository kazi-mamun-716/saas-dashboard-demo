// ============================================================
// Supabase Client — Database Connection
// ============================================================
// Provides two clients:
// - supabase (server-side): service role key for admin API access
// - supabaseBrowser (client-side): anon key for Realtime subscriptions
// ============================================================

import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Server-side client (for API routes — service role)
export const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null

/** Check if Supabase is configured for server-side operations */
export function isSupabaseConfigured(): boolean {
  return !!supabase
}

// Browser-safe client (for realtime subscriptions — anon key)
const supabaseAnonKey =
  typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : undefined

/** Create a browser-side Supabase client for Realtime subscriptions */
export function getBrowserClient() {
  if (typeof window === "undefined") return null
  if (!supabaseUrl || !supabaseAnonKey) return null
  return createClient(supabaseUrl, supabaseAnonKey)
}

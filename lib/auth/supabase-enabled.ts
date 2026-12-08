/**
 * Supabase login is off: the project behind NEXT_PUBLIC_SUPABASE_URL no longer
 * exists, so asking it for a session on every request only costs time.
 * Set ENABLE_SUPABASE_AUTH=true (with a working URL and anon key) to turn
 * login back on; everything else already falls back to the visitor cookie.
 */
export const supabaseAuthEnabled =
  process.env.ENABLE_SUPABASE_AUTH === 'true' &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

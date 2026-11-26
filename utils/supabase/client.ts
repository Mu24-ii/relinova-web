import { createBrowserClient } from '@supabase/ssr'
import { getSupabaseEnv } from './config'

// يرمي خطأ واضحاً إذا كانت المتغيرات ناقصة؛ افحص isSupabaseConfigured قبل الاستدعاء
export function createClient() {
  const { url, anonKey } = getSupabaseEnv()
  return createBrowserClient(url, anonKey)
}

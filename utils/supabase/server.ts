import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { getSupabaseEnv } from './config';

// عميل Supabase للاستخدام في Server Components و Route Handlers
// يرمي خطأ واضحاً إذا كانت المتغيرات ناقصة؛ افحص isSupabaseConfigured قبل الاستدعاء
export async function createClient() {
  const { url, anonKey } = getSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(
    url,
    anonKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // يحدث عند الاستدعاء من Server Component؛ proxy.ts يتولى تجديد الجلسة
          }
        },
      },
    }
  );
}

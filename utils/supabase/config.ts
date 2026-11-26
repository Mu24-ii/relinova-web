// فحص وجود متغيرات Supabase. يجب ذكر كل متغير بالاسم الحرفي
// (process.env.NEXT_PUBLIC_...) لكي يضمّنه Next.js في كود المتصفح وقت الـ build.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const missingSupabaseEnv: string[] = [
  ...(SUPABASE_URL ? [] : ['NEXT_PUBLIC_SUPABASE_URL']),
  ...(SUPABASE_ANON_KEY ? [] : ['NEXT_PUBLIC_SUPABASE_ANON_KEY']),
];

export const isSupabaseConfigured = missingSupabaseEnv.length === 0;

export function getSupabaseEnv() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error(`Supabase is not configured. Missing: ${missingSupabaseEnv.join(', ')}`);
  }
  return { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY };
}

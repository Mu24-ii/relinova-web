import { createServerClient } from '@supabase/ssr';
import type { NextRequest, NextResponse } from 'next/server';
import { getSupabaseEnv, isSupabaseConfigured } from './config';

// تحديث جلسة Supabase (تجديد التوكن) على الاستجابة التي أنشأها next-intl
export async function updateSession(request: NextRequest, response: NextResponse) {
  // بدون متغيرات Supabase نتخطى الجلسة بدل إسقاط كل صفحات الموقع
  if (!isSupabaseConfigured) return response;

  const { url, anonKey } = getSupabaseEnv();
  const supabase = createServerClient(
    url,
    anonKey,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    }
  );

  // لا تضع أي كود بين إنشاء العميل وهذا السطر: هو الذي يجدد الجلسة عند انتهائها
  await supabase.auth.getClaims();

  return response;
}

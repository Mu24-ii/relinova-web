import { type EmailOtpType } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { isSupabaseConfigured } from '@/utils/supabase/config';

// يستقبل رابط التأكيد من بريد Supabase (احتياطي بجانب رمز الـ 6 أرقام)
// الرابط المتوقع: /{locale}/auth/confirm?token_hash=...&type=signup
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ locale: string }> }
) {
  const { locale } = await params;
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;

  if (token_hash && type && isSupabaseConfigured) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });

    if (!error) {
      return NextResponse.redirect(`${origin}/${locale}`);
    }
  }

  // رابط غير صالح أو منتهي: نرجع لصفحة التوثيق لإدخال الرمز أو طلب رمز جديد
  return NextResponse.redirect(`${origin}/${locale}/verify-account`);
}

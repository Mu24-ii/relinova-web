import { missingSupabaseEnv } from '@/utils/supabase/config';

// رسالة واضحة بدل انهيار الصفحة عندما تكون متغيرات Supabase ناقصة في بيئة النشر
export default function SupabaseConfigNotice({ locale }: { locale: string }) {
  const isArabic = locale === 'ar';

  return (
    <main className="min-h-screen bg-[#0B1628] flex items-center justify-center py-12 px-6 w-full text-white" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-md w-full bg-[#142238] rounded-3xl shadow-2xl border border-white/10 p-8 md:p-10 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">
          {isArabic ? 'خدمة الحسابات غير متاحة حالياً' : 'Accounts are temporarily unavailable'}
        </h1>

        <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {isArabic
            ? '⚠️ لم يتم ضبط إعدادات الاتصال بخدمة الحسابات على الخادم. يرجى المحاولة لاحقاً أو التواصل معنا.'
            : '⚠️ The account service connection is not configured on the server. Please try again later or contact us.'}
        </div>

        <p className="text-xs text-[#B8C2D1]" dir="ltr">
          Missing: {missingSupabaseEnv.join(', ')}
        </p>
      </div>
    </main>
  );
}

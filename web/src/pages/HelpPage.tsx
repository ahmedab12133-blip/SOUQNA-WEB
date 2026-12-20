import React from 'react';
import { HelpCircle, PlusCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    q: 'كيف أضيف إعلاناً في منصة سُوقنا؟',
    a: 'سجّل دخولك إلى حسابك ثم اضغط على زر «أضف إعلان»، واختر القسم الرئيسي والفرعي، وحدد السعر بالجنيه السوداني (ج.س) والمدينة، ثم أرسل الإعلان للمراجعة.',
  },
  {
    q: 'هل يعمل حسابي في تطبيق Android على الموقع الإلكتروني؟',
    a: 'نعم، الموقع الإلكتروني وتطبيق Android يشتركان في نفس قاعدة بيانات Supabase Auth، لذا يمكنك تسجيل الدخول بنفس البريد وكلمة المرور ومشاهدة جميع إعلاناتك.',
  },
  {
    q: 'لماذا يظهر إعلاني بحالة «قيد المراجعة»؟',
    a: 'تُحفظ الإعلانات الجديدة بحالة pending تلقائياً لضمان الجودة ومطابقة السياسات، وبعد مراجعتها من الإدارة تصبح نشطة وظاهرة للجميع.',
  },
  {
    q: 'هل يمكنني تعديل إعلاني بعد نشره؟',
    a: 'تسمح سياسات الأمان الحالية بتعديل الإعلان من قِبل صاحبه طالما كانت حالته «قيد المراجعة».',
  },
];

export const HelpPage: React.FC = () => {
  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="text-center mb-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 mb-3">
          <HelpCircle className="h-7 w-7" />
        </div>
        <h1 className="font-display font-black text-3xl text-navy-900">مركز المساعدة</h1>
        <p className="mt-1.5 text-sm text-slate-600">إجابات سريعة لأكثر الأسئلة شيوعاً حول استخدام سُوقنا</p>
      </div>

      <div className="space-y-3.5">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-[20px] bg-white border border-slate-200/80 shadow-card p-5 sm:p-6"
          >
            <h2 className="font-display font-extrabold text-[16px] text-navy-900 flex items-center gap-2">
              <span className="section-dash" />
              {item.q}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-[24px] bg-gradient-to-l from-navy-900 to-navy-950 p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-gold-500/30">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 text-gold-400 shrink-0" />
          <div>
            <div className="font-display font-bold text-base">هل لديك استفسار آخر؟</div>
            <div className="text-xs text-white/75">يسعد فريق دعم سُوقنا بمساعدتك في أي وقت</div>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Link to="/contact" className="btn-gold rounded-xl px-5 py-2.5 text-sm font-display font-bold">
            تواصل معنا
          </Link>
          <Link
            to="/ads/new"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            <PlusCircle className="h-4 w-4" />
            أضف إعلان
          </Link>
        </div>
      </div>
    </div>
  );
};

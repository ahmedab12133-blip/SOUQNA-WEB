import React from 'react';
import { Headphones, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ContactPage: React.FC = () => {
  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="text-center mb-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emeraldBrand-700 text-white mb-3 shadow-card">
          <Headphones className="h-7 w-7" />
        </div>
        <h1 className="font-display font-black text-3xl text-navy-900">تواصل معنا</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          فريق سُوقنا جاهز لمساعدتك والإجابة عن استفساراتك حول الإعلانات والحسابات
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-[20px] bg-white border border-slate-200/80 shadow-card p-6 text-center">
          <Mail className="h-7 w-7 text-gold-600 mx-auto mb-2.5" />
          <h2 className="font-display font-bold text-base text-navy-900">الدعم عبر البريد</h2>
          <p className="mt-1 text-xs text-slate-500">يمكنك مراجعة البريد المعتمد لمنصة سُوقنا لطلبات الدعم الفني.</p>
        </div>
        <div className="rounded-[20px] bg-white border border-slate-200/80 shadow-card p-6 text-center">
          <MapPin className="h-7 w-7 text-emeraldBrand-700 mx-auto mb-2.5" />
          <h2 className="font-display font-bold text-base text-navy-900">التغطية</h2>
          <p className="mt-1 text-xs text-slate-500">الخرطوم وكافة مدن السودان • جميع الأسعار بالجنيه السوداني (ج.س).</p>
        </div>
        <div className="rounded-[20px] bg-white border border-slate-200/80 shadow-card p-6 text-center">
          <ShieldCheck className="h-7 w-7 text-navy-900 mx-auto mb-2.5" />
          <h2 className="font-display font-bold text-base text-navy-900">أمان البيانات</h2>
          <p className="mt-1 text-xs text-slate-500">تُحمى جميع الحسابات والإعلانات وفق سياسات Supabase Auth وRLS.</p>
        </div>
      </div>

      <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6 sm:p-8 text-center">
        <h3 className="font-display font-extrabold text-lg text-navy-900">قبل التواصل</h3>
        <p className="mt-2 text-sm text-slate-600 max-w-lg mx-auto">
          لا تشارك أبداً كلمة مرور حسابك أو أي مفتاح سري مع أي جهة. للاطلاع على خطوات إضافة الإعلانات أو استعادة الحساب، تصفّح مركز المساعدة.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link to="/help" className="btn-gold rounded-xl px-6 py-2.5 text-sm font-display font-extrabold">
            زيارة مركز المساعدة
          </Link>
          <Link to="/" className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-bold text-navy-900 hover:border-gold-400">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
};

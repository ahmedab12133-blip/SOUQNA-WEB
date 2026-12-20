import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-8 bg-navy-950 text-white/80 border-t border-gold-500/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <BrandLogo compact />
            <p className="text-xs text-white/60">
              منصة سُوقنا الرسمية للإعلانات المبوبة في السودان • جميع الأسعار بالجنيه السوداني (ج.س)
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <Link to="/" className="hover:text-gold-300 transition">الرئيسية</Link>
            <Link to="/categories" className="hover:text-gold-300 transition">الأقسام</Link>
            <Link to="/search" className="hover:text-gold-300 transition">بحث متقدم</Link>
            <Link to="/favorites" className="hover:text-gold-300 transition">المفضلة</Link>
            <Link to="/ads/new" className="hover:text-gold-300 transition">أضف إعلان</Link>
            <Link to="/help" className="hover:text-gold-300 transition">المساعدة</Link>
            <Link to="/contact" className="hover:text-gold-300 transition">تواصل معنا</Link>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© {new Date().getFullYear()} SOUQNA - سُوقنا. جميع الحقوق محفوظة.</span>
          <span>متصل بنفس قاعدة بيانات Supabase بأمان تام مع تطبيق سياسات RLS</span>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, PlusCircle, Sparkles } from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { CategoryGrid } from '../components/CategoryGrid';
import { ListingCard } from '../components/ListingCard';
import { FeaturesBanner } from '../components/FeaturesBanner';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { supabaseConfigStatus } from '../lib/supabase';
import type { Listing, MainCategory } from '../types/marketplace';

interface HomePageProps {
  categories: MainCategory[];
  isLoadingCategories: boolean;
  latestAds: Listing[];
  isLoadingAds: boolean;
  adsError: string | null;
}

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  isLoadingCategories,
  latestAds,
  isLoadingAds,
  adsError,
}) => {
  return (
    <div className="animate-fade-up">
      {/* Hero Banner with Search Capsule */}
      <HeroSection categories={categories} />

      {/* Main 18 Categories Grid (9×2 Desktop) */}
      <CategoryGrid categories={categories} isLoading={isLoadingCategories} />

      {/* Latest Listings Section (6 Columns Desktop matching reference) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10">
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <h2 className="font-display font-black text-[19px] sm:text-[22px] text-navy-900 flex items-center gap-2.5">
            <span className="section-dash" />
            <span>أحدث الإعلانات</span>
          </h2>

          <Link
            to="/search"
            className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14.5px] font-display font-bold text-navy-800 hover:text-gold-600 transition"
          >
            <span>عرض المزيد</span>
            <ArrowLeft className="h-4 w-4 text-gold-600" />
          </Link>
        </div>

        {supabaseConfigStatus.kind !== 'valid' && (
          <div className="mb-4">
            <ConnectionNotice />
          </div>
        )}

        {adsError && (
          <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {adsError}
          </div>
        )}

        {isLoadingAds ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-[250px] rounded-[20px] bg-white border border-slate-200/70 animate-pulse"
              />
            ))}
          </div>
        ) : latestAds.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {latestAds.slice(0, 12).map((ad) => (
              <ListingCard key={ad.id} listing={ad} />
            ))}
          </div>
        ) : (
          <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-8 sm:p-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emeraldBrand-50 text-emeraldBrand-700 mb-3">
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="font-display text-lg font-extrabold text-navy-900">
              {supabaseConfigStatus.kind === 'valid'
                ? 'لا توجد إعلانات نشطة حالياً'
                : 'اربط قاعدة Supabase لعرض الإعلانات الحقيقية فوراً'}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
              {supabaseConfigStatus.kind === 'valid'
                ? 'كن أول من يضيف إعلانه في منصة سُوقنا بالجنيه السوداني.'
                : 'بعد إضافة VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY ستظهر هنا أحدث الإعلانات النشطة من جدول public.ads تلقائياً.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/ads/new"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-sm font-extrabold shadow-gold"
              >
                <PlusCircle className="h-4 w-4" />
                <span>أضف إعلانك الآن</span>
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 px-6 py-2.5 font-display text-sm font-bold text-navy-900 hover:border-emeraldBrand-700 hover:text-emeraldBrand-700 transition"
              >
                <span>استكشف الأقسام الـ 18</span>
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Luxury Navy & Gold Features Banner */}
      <FeaturesBanner />
    </div>
  );
};

import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Heart, Info, Search, Trash2 } from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { useFavorites } from '../context/FavoritesContext';
import { supabaseConfigStatus } from '../lib/supabase';
import { fetchAdsByIds } from '../services/marketplaceApi';
import type { MainCategory } from '../types/marketplace';

interface FavoritesPageProps {
  categories: MainCategory[];
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({ categories }) => {
  const { favoriteIds, clearFavorites, removeFavorite } = useFavorites();
  const isReady = supabaseConfigStatus.kind === 'valid';

  const idsKey = useMemo(() => [...favoriteIds].sort().join(','), [favoriteIds]);

  const {
    data: savedAds = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['favorites_ads', idsKey, categories.length],
    queryFn: () => fetchAdsByIds(favoriteIds, categories),
    enabled: isReady && favoriteIds.length > 0,
    staleTime: 1000 * 60 * 2,
  });

  const missingIds = useMemo(() => {
    if (!isReady || isLoading || favoriteIds.length === 0) return [];
    const found = new Set(savedAds.map((ad) => ad.id));
    return favoriteIds.filter((id) => !found.has(id));
  }, [isReady, isLoading, favoriteIds, savedAds]);

  const handleClearAll = () => {
    if (window.confirm('هل تريد مسح جميع الإعلانات المحفوظة من المفضلة المحلية؟')) {
      clearFavorites();
    }
  };

  const handleCleanMissing = () => {
    for (const id of missingIds) {
      removeFavorite(id);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-navy-900 flex items-center gap-2.5">
            <span className="section-dash" />
            <Heart className="h-6 w-6 fill-red-500 text-red-500" />
            <span>المفضلة ({favoriteIds.length})</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            الإعلانات التي قمت بحفظها للرجوع إليها لاحقاً.
          </p>
        </div>

        {favoriteIds.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 transition self-start sm:self-auto"
          >
            <Trash2 className="h-4 w-4" />
            <span>مسح الكل</span>
          </button>
        )}
      </div>

      {/* Explicit local-only notice (no Supabase favorites table assumed) */}
      <div className="mb-5 rounded-2xl border border-emeraldBrand-500/25 bg-emeraldBrand-50 px-4 py-3 text-xs sm:text-sm text-emeraldBrand-900 flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-emeraldBrand-700" />
        <span>
          تُحفظ المفضلة محلياً على هذا المتصفح فقط (<code className="font-mono text-[11px]">localStorage</code>) ولا تفترض وجود جدول مفضلة في قاعدة البيانات ولا تتم مزامنتها مع تطبيق Android.
        </span>
      </div>

      {!isReady && (
        <div className="mb-5">
          <ConnectionNotice />
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error instanceof Error ? error.message : 'تعذر تحميل الإعلانات المحفوظة.'}
        </div>
      )}

      {missingIds.length > 0 && (
        <div className="mb-5 rounded-2xl border border-gold-400/50 bg-gold-100/60 px-4 py-3 text-sm text-navy-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <span>
            يوجد {missingIds.length} إعلان محفوظ لم يعد متاحاً أو نشطاً حالياً.
          </span>
          <button
            type="button"
            onClick={handleCleanMissing}
            className="inline-flex items-center justify-center rounded-xl bg-white border border-gold-400 px-3.5 py-1.5 text-xs font-bold text-navy-900 hover:bg-gold-50"
          >
            إزالة غير المتاحة من القائمة
          </button>
        </div>
      )}

      {favoriteIds.length === 0 ? (
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500 mb-3">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="font-display text-lg font-extrabold text-navy-900">
            قائمة المفضلة فارغة حالياً
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 max-w-md mx-auto">
            اضغط على أيقونة القلب في أي إعلان لحفظه هنا والرجوع إليه في أي وقت.
          </p>
          <Link
            to="/search"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-2.5 mt-5 font-display text-sm font-extrabold shadow-gold"
          >
            <Search className="h-4 w-4" />
            <span>تصفّح الإعلانات</span>
          </Link>
        </div>
      ) : !isReady ? (
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-8 text-center">
          <h2 className="font-display text-lg font-extrabold text-navy-900">
            لديك {favoriteIds.length} إعلان محفوظ محلياً
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            ستظهر تفاصيل الإعلانات النشطة تلقائياً بعد ربط متغيرات Supabase العامة.
          </p>
        </div>
      ) : isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: Math.min(favoriteIds.length, 5) }).map((_, i) => (
            <div key={i} className="h-[250px] rounded-[20px] bg-white animate-pulse border border-canvas-border" />
          ))}
        </div>
      ) : savedAds.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {savedAds.map((ad) => (
            <ListingCard key={ad.id} listing={ad} />
          ))}
        </div>
      ) : (
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-10 text-center">
          <h2 className="font-display text-lg font-extrabold text-navy-900">
            لا توجد إعلانات نشطة مطابقة لقائمة المفضلة حالياً
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            ربما تم حذف هذه الإعلانات أو تغيير حالتها إلى غير نشطة.
          </p>
          <button
            type="button"
            onClick={handleCleanMissing}
            className="mt-5 inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-navy-900 hover:border-gold-400"
          >
            تنظيف القائمة
          </button>
        </div>
      )}
    </div>
  );
};

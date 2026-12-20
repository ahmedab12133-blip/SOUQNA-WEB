import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { ListingCard } from '../components/ListingCard';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { fetchAds } from '../services/marketplaceApi';
import { SUDAN_CITIES } from '../data/cities';
import { supabaseConfigStatus } from '../lib/supabase';
import type { MainCategory, SortOrder } from '../types/marketplace';

interface SearchPageProps {
  categories: MainCategory[];
}

export const SearchPage: React.FC<SearchPageProps> = ({ categories }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [categoryId, setCategoryId] = useState(searchParams.get('category') ?? '');
  const [subCategoryId, setSubCategoryId] = useState(searchParams.get('sub') ?? '');
  const [city, setCity] = useState(searchParams.get('city') ?? '');
  const [minPrice, setMinPrice] = useState(searchParams.get('min') ?? '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max') ?? '');
  const [sortOrder, setSortOrder] = useState<SortOrder>((searchParams.get('sort') as SortOrder) || 'newest');

  // Sync local state if URL params change via Navbar/Category clicks
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
    setCategoryId(searchParams.get('category') ?? '');
    setSubCategoryId(searchParams.get('sub') ?? '');
    setCity(searchParams.get('city') ?? '');
    setMinPrice(searchParams.get('min') ?? '');
    setMaxPrice(searchParams.get('max') ?? '');
    setSortOrder((searchParams.get('sort') as SortOrder) || 'newest');
  }, [searchParams]);

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === categoryId) ?? null,
    [categories, categoryId]
  );

  const filterObj = useMemo(
    () => ({
      query: searchParams.get('q') ?? '',
      categoryId: searchParams.get('category') ?? '',
      subCategoryId: searchParams.get('sub') ?? '',
      city: searchParams.get('city') ?? '',
      minPrice: searchParams.get('min') ? Number(searchParams.get('min')) : undefined,
      maxPrice: searchParams.get('max') ? Number(searchParams.get('max')) : undefined,
      sortOrder: ((searchParams.get('sort') as SortOrder) || 'newest') as SortOrder,
    }),
    [searchParams]
  );

  const { data: results = [], isLoading, error } = useQuery({
    queryKey: ['search_ads', filterObj, categories.length],
    queryFn: () => fetchAds(filterObj, categories, { includeAllStatuses: false, limit: 60 }),
    enabled: supabaseConfigStatus.kind === 'valid',
  });

  const applyFilters = (e?: React.FormEvent) => {
    e?.preventDefault();
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (categoryId) next.set('category', categoryId);
    if (subCategoryId) next.set('sub', subCategoryId);
    if (city) next.set('city', city);
    if (minPrice.trim()) next.set('min', minPrice.trim());
    if (maxPrice.trim()) next.set('max', maxPrice.trim());
    if (sortOrder !== 'newest') next.set('sort', sortOrder);
    setSearchParams(next);
  };

  const resetFilters = () => {
    setQuery('');
    setCategoryId('');
    setSubCategoryId('');
    setCity('');
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('newest');
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-up">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-navy-900 flex items-center gap-2.5">
          <span className="section-dash" />
          <span>بحث متقدم في سُوقنا</span>
        </h1>
        <span className="text-sm font-semibold text-slate-600">
          {results.length > 0 ? `${results.length} نتيجة` : ''}
        </span>
      </div>

      {/* Filters Card */}
      <form
        onSubmit={applyFilters}
        className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-5 sm:p-6 mb-6"
      >
        <div className="flex items-center gap-2 text-sm font-display font-bold text-navy-900 mb-4">
          <SlidersHorizontal className="h-4 w-4 text-gold-600" />
          <span>خيارات التصفية</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">كلمة البحث</label>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="مثال: تويوتا، شقة، آيفون..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">القسم الرئيسي</label>
            <select
              value={categoryId}
              onChange={(e) => {
                setCategoryId(e.target.value);
                setSubCategoryId('');
              }}
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <option value="">جميع الأقسام</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name_ar}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">القسم الفرعي</label>
            <select
              value={subCategoryId}
              onChange={(e) => setSubCategoryId(e.target.value)}
              disabled={!activeCategory || activeCategory.subCategories.length === 0}
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50"
            >
              <option value="">الكل</option>
              {(activeCategory?.subCategories ?? []).map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name_ar}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">المدينة</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <option value="">جميع المدن</option>
              {SUDAN_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">السعر من (ج.س)</label>
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">السعر إلى (ج.س)</label>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="مثال: 5000000"
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">الترتيب</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            >
              <option value="newest">الأحدث</option>
              <option value="price_low">الأقل سعراً</option>
              <option value="price_high">الأعلى سعراً</option>
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="btn-gold flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-xl font-display text-sm font-extrabold"
            >
              <Search className="h-4 w-4" />
              <span>تطبيق البحث</span>
            </button>
            <button
              type="button"
              onClick={resetFilters}
              aria-label="إعادة تعيين الفلاتر"
              className="h-11 w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-canvas-tile text-navy-900 hover:bg-slate-100 transition"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </form>

      <ConnectionNotice />

      {error && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error instanceof Error ? error.message : 'تعذر تحميل نتائج البحث.'}
        </div>
      )}

      {isLoading ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="h-[250px] rounded-[20px] bg-white animate-pulse border border-canvas-border" />
          ))}
        </div>
      ) : results.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {results.map((ad) => (
            <ListingCard key={ad.id} listing={ad} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[24px] bg-white border border-slate-200/80 p-10 text-center">
          <p className="font-display text-lg font-extrabold text-navy-900">
            {supabaseConfigStatus.kind === 'valid'
              ? 'لا توجد إعلانات مطابقة لخيارات البحث الحالية'
              : 'أكمل ربط Supabase لعرض نتائج البحث الحقيقية'}
          </p>
          <p className="mt-1 text-sm text-slate-500">جرّب تخفيف الفلاتر أو اختيار مدينة أو قسم مختلف.</p>
        </div>
      )}
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, FolderTree, Search } from 'lucide-react';
import { CategoryArtwork } from '../components/CategoryArtwork';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { buildOrderedCategorySlots } from '../data/categoryIcons';
import type { MainCategory } from '../types/marketplace';

interface CategoriesPageProps {
  categories: MainCategory[];
  isLoading: boolean;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ categories, isLoading }) => {
  const [search, setSearch] = useState('');
  const [selectedMainKey, setSelectedMainKey] = useState<string | null>(null);

  const orderedSlots = useMemo(() => buildOrderedCategorySlots(categories), [categories]);

  const totalSubCount = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.subCategories.length, 0),
    [categories]
  );

  const filteredSlots = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return orderedSlots;
    return orderedSlots
      .map((slot) => {
        const mainName = `${slot.dbCategory?.name_ar ?? slot.preset.labelAr} ${
          slot.dbCategory?.name_en ?? ''
        } ${slot.dbCategory?.slug ?? ''}`.toLowerCase();
        const matchingSubs = (slot.dbCategory?.subCategories ?? []).filter((sub) =>
          `${sub.name_ar} ${sub.name_en ?? ''} ${sub.slug}`.toLowerCase().includes(q)
        );
        if (mainName.includes(q)) return slot;
        if (matchingSubs.length > 0 && slot.dbCategory) {
          return { ...slot, dbCategory: { ...slot.dbCategory, subCategories: matchingSubs } };
        }
        return null;
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [orderedSlots, search]);

  const activeSlot =
    filteredSlots.find((s) => (s.dbCategory?.id ?? s.preset.key) === selectedMainKey) ??
    filteredSlots[0] ??
    null;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-up">
      {/* Header */}
      <div className="rounded-[24px] bg-gradient-to-l from-navy-950 via-navy-800 to-navy-900 p-6 sm:p-8 text-white shadow-card mb-6 border border-gold-500/25">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-500/20 border border-gold-400/30 px-3 py-1 text-xs font-display font-bold text-gold-300 mb-3">
              <FolderTree className="h-3.5 w-3.5" />
              <span>
                {categories.length > 0
                  ? `${categories.length} قسماً رئيسياً • ${totalSubCount} قسماً فرعياً`
                  : 'دليل الـ 18 قسماً رئيسياً'}
              </span>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl">دليل أقسام سُوقنا</h1>
            <p className="mt-1 text-sm text-white/75">
              تصفّح الأقسام الرئيسية والفرعية وابحث باللغة العربية أو الإنجليزية
            </p>
          </div>

          <div className="relative w-full md:w-[340px]">
            <Search className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث داخل الأقسام أو الفرعية..."
              className="h-12 w-full rounded-xl bg-white pr-10 pl-4 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>
        </div>
      </div>

      <ConnectionNotice />

      {isLoading ? (
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-white animate-pulse border border-canvas-border" />
          ))}
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Categories List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {filteredSlots.map((slot) => {
              const id = slot.dbCategory?.id ?? slot.preset.key;
              const isSelected = (activeSlot?.dbCategory?.id ?? activeSlot?.preset.key) === id;
              const label = slot.dbCategory?.name_ar ?? slot.preset.labelAr;
              const count = slot.dbCategory?.subCategories.length ?? 0;

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedMainKey(id)}
                  className={`flex items-center justify-between gap-3 rounded-2xl p-3.5 text-right transition border ${
                    isSelected
                      ? 'bg-navy-900 text-white border-gold-400 shadow-card'
                      : 'bg-white text-navy-900 border-slate-200/80 hover:border-emeraldBrand-500/60'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-white/15' : 'bg-canvas-tile'
                      }`}
                    >
                      <CategoryArtwork visualKey={slot.preset.key} className="h-9 w-9" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[14.5px] truncate">{label}</div>
                      <div className={`text-xs ${isSelected ? 'text-gold-300' : 'text-slate-500'}`}>
                        {slot.dbCategory ? `${count} قسم فرعي` : 'اختر للبحث'}
                      </div>
                    </div>
                  </div>
                  <ChevronLeft className={`h-4 w-4 shrink-0 ${isSelected ? 'text-gold-400' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Subcategories Detail Pane */}
          <div className="lg:col-span-7">
            {activeSlot ? (
              <div className="sticky top-[94px] rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-canvas-border">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-canvas-tile border border-canvas-border">
                      <CategoryArtwork visualKey={activeSlot.preset.key} className="h-12 w-12" />
                    </div>
                    <div>
                      <h2 className="font-display font-black text-xl text-navy-900">
                        {activeSlot.dbCategory?.name_ar ?? activeSlot.preset.labelAr}
                      </h2>
                      {activeSlot.dbCategory?.name_en && (
                        <p className="text-xs text-slate-500">{activeSlot.dbCategory.name_en}</p>
                      )}
                    </div>
                  </div>

                  <Link
                    to={
                      activeSlot.dbCategory
                        ? `/search?category=${encodeURIComponent(activeSlot.dbCategory.id)}`
                        : `/search?q=${encodeURIComponent(activeSlot.preset.labelAr)}`
                    }
                    className="btn-gold inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-display font-extrabold"
                  >
                    عرض كل إعلانات القسم
                  </Link>
                </div>

                {activeSlot.dbCategory && activeSlot.dbCategory.subCategories.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {activeSlot.dbCategory.subCategories.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/search?category=${encodeURIComponent(activeSlot.dbCategory!.id)}&sub=${encodeURIComponent(sub.id)}`}
                        className="group flex items-center justify-between rounded-xl bg-canvas-tile px-3.5 py-3 text-sm font-semibold text-navy-900 border border-transparent hover:bg-emeraldBrand-50 hover:border-emeraldBrand-500/40 hover:text-emeraldBrand-800 transition"
                      >
                        <span className="truncate">{sub.name_ar}</span>
                        <ChevronLeft className="h-4 w-4 text-slate-400 group-hover:text-emeraldBrand-700 shrink-0" />
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl bg-canvas-tile p-6 text-center text-sm text-slate-600">
                    {activeSlot.dbCategory
                      ? 'لا توجد أقسام فرعية مطابقة لبحثك تحت هذا القسم.'
                      : 'عند ربط متغيرات Supabase ستظهر هنا الأقسام الفرعية الـ 324 الحقيقية مباشرةً من قاعدة البيانات.'}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-[24px] bg-white border border-slate-200/80 p-10 text-center text-slate-500">
                لا توجد أقسام مطابقة لكلمة البحث.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

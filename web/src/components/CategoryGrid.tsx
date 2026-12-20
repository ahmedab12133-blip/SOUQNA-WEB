import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CategoryArtwork } from './CategoryArtwork';
import { buildOrderedCategorySlots } from '../data/categoryIcons';
import type { MainCategory } from '../types/marketplace';

interface CategoryGridProps {
  categories: MainCategory[];
  isLoading: boolean;
}

/**
 * 18-category rounded sheet matching the reference image exactly:
 * 9 columns × 2 rows on desktop, adaptive 6/3/2 columns on smaller screens.
 */
export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, isLoading }) => {
  const slots = buildOrderedCategorySlots(categories);

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
      <div className="categories-sheet rounded-[24px] p-4 sm:p-6 shadow-card">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <h2 className="font-display font-black text-[19px] sm:text-[22px] text-navy-900 flex items-center gap-2.5">
            <span className="section-dash" />
            <span>الأقسام الرئيسية</span>
            {categories.length > 0 && (
              <span className="text-xs font-semibold text-emeraldBrand-700 bg-emeraldBrand-50 px-2.5 py-0.5 rounded-full">
                {categories.length}
              </span>
            )}
          </h2>

          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14.5px] font-display font-bold text-navy-800 hover:text-gold-600 transition"
          >
            <span>عرض جميع الأقسام</span>
            <ArrowLeft className="h-4 w-4 text-gold-600" />
          </Link>
        </div>

        {/* 18-Category Grid (9×2 desktop matching the reference) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 lg:grid-cols-9 gap-2.5 sm:gap-3">
          {isLoading
            ? Array.from({ length: 18 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[108px] rounded-2xl bg-canvas-tile animate-pulse border border-canvas-border/70"
                />
              ))
            : slots.map((slot) => {
                const label = slot.dbCategory?.name_ar ?? slot.preset.labelAr;
                const target = slot.dbCategory
                  ? `/search?category=${encodeURIComponent(slot.dbCategory.id)}`
                  : `/search?q=${encodeURIComponent(slot.preset.labelAr)}`;

                return (
                  <Link
                    key={slot.dbCategory?.id ?? slot.preset.key}
                    to={target}
                    className="group flex flex-col items-center justify-center rounded-2xl bg-canvas-tile px-2 py-3.5 text-center border border-slate-200/60 shadow-tile hover:bg-white hover:border-gold-400/70 hover:shadow-card hover:-translate-y-0.5 transition duration-200 min-h-[108px]"
                  >
                    <div className="transition-transform duration-200 group-hover:scale-110">
                      <CategoryArtwork visualKey={slot.preset.key} className="h-12 w-12" />
                    </div>
                    <span className="mt-2 font-display text-[12.5px] sm:text-[13px] font-bold text-navy-900 leading-tight line-clamp-2">
                      {label}
                    </span>
                  </Link>
                );
              })}
        </div>
      </div>
    </section>
  );
};

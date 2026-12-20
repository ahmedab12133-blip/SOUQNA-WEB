import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { CategoryArtwork } from './CategoryArtwork';
import { resolveCategoryVisual } from '../data/categoryIcons';
import { formatCompactPrice } from '../lib/currency';
import { useFavorites } from '../context/FavoritesContext';
import { LISTING_STATUS_LABELS, type Listing } from '../types/marketplace';

interface ListingCardProps {
  listing: Listing;
  showStatusBadge?: boolean;
}

/**
 * Editorial listing card matching the reference screenshot anatomy:
 * - Rounded-2xl white surface with crisp soft shadow
 * - Rich category-themed visual header with circular favorite heart button at top-left (RTL end)
 * - Title, gold location pin + city, bold emerald price in ج.س (SDG)
 * Note: Uses themed vector artwork because the real `public.ads` table has no `images` column.
 */
export const ListingCard: React.FC<ListingCardProps> = ({ listing, showStatusBadge = false }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(listing.id);
  const visual = resolveCategoryVisual(
    listing.categoryNameAr ?? listing.categoryLabel,
    listing.categoryNameEn ?? null,
    listing.categorySlug ?? null
  );

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[20px] bg-white border border-slate-200/70 shadow-card hover:border-gold-400/70 hover:-translate-y-0.5 transition duration-200">
      {/* Top Visual Area */}
      <Link
        to={`/ads/${encodeURIComponent(listing.id)}`}
        className={`relative block aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${visual.accentBg}`}
      >
        {/* Subtle decorative circles for luxury depth */}
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/50 blur-lg" />
        <div className="pointer-events-none absolute -left-8 -bottom-8 h-28 w-28 rounded-full bg-navy-900/5 blur-lg" />

        <div className="flex h-full w-full items-center justify-center p-4 transition-transform duration-300 group-hover:scale-105">
          <CategoryArtwork visualKey={visual.key} className="h-20 w-20 drop-shadow-md" />
        </div>

        {/* Category pill bottom-right */}
        {listing.categoryLabel && (
          <span className="absolute bottom-2.5 right-2.5 max-w-[82%] truncate rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900 shadow-sm backdrop-blur-sm">
            {listing.categoryLabel.split('•')[0].trim()}
          </span>
        )}

        {/* Optional Status Badge for owner/admin views */}
        {showStatusBadge && (
          <span
            className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold shadow-sm ${
              listing.status === 'active'
                ? 'bg-emeraldBrand-700 text-white'
                : listing.status === 'pending'
                ? 'bg-gold-500 text-navy-900'
                : 'bg-slate-700 text-white'
            }`}
          >
            {LISTING_STATUS_LABELS[listing.status]}
          </span>
        )}
      </Link>

      {/* Top-Left (RTL End) Floating Circular Heart Button matching reference */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(listing.id);
        }}
        aria-label={fav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
        className="absolute left-2.5 top-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-md border border-slate-100 hover:scale-110 transition"
      >
        <Heart
          className={`h-4 w-4 transition ${
            fav ? 'fill-red-500 text-red-500' : 'text-red-500/80'
          }`}
        />
      </button>

      {/* Card Content */}
      <Link
        to={`/ads/${encodeURIComponent(listing.id)}`}
        className="flex flex-1 flex-col justify-between p-3.5 text-right"
      >
        <div>
          <h3 className="font-display text-[14.5px] font-extrabold text-navy-900 line-clamp-1 group-hover:text-emeraldBrand-700 transition">
            {listing.title}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-[12px] text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-600" />
            <span className="truncate">{listing.city || 'السودان'}</span>
          </div>
        </div>

        <div className="mt-2.5 font-display text-[16px] font-black text-emeraldBrand-700 tabular-nums">
          {formatCompactPrice(listing.price, listing.currency)}
        </div>
      </Link>
    </article>
  );
};

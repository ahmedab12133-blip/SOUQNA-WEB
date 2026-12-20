import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowRight,
  Calendar,
  Check,
  Edit3,
  EyeOff,
  Heart,
  MapPin,
  Share2,
  Shield,
  Tag,
  Trash2,
} from 'lucide-react';
import { CategoryArtwork } from '../components/CategoryArtwork';
import { resolveCategoryVisual } from '../data/categoryIcons';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { formatPrice } from '../lib/currency';
import { invalidateListingQueries } from '../lib/queryInvalidation';
import { deleteAd, fetchAdById, updateAdStatus } from '../services/marketplaceApi';
import { LISTING_STATUS_LABELS, type ListingStatus, type MainCategory } from '../types/marketplace';

interface ListingDetailPageProps {
  categories: MainCategory[];
}

export const ListingDetailPage: React.FC<ListingDetailPageProps> = ({ categories }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, isAdmin } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const { data: ad, isLoading, error } = useQuery({
    queryKey: ['ad_detail', id, categories.length],
    queryFn: () => fetchAdById(id ?? '', categories),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10">
        <div className="h-[420px] rounded-[24px] bg-white animate-pulse border border-canvas-border" />
      </div>
    );
  }

  if (error || !ad) {
    return (
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-14 text-center">
        <div className="rounded-[24px] bg-white border border-slate-200/80 p-10 shadow-card">
          <h1 className="font-display text-2xl font-black text-navy-900">الإعلان غير موجود</h1>
          <p className="mt-2 text-sm text-slate-600">
            {error instanceof Error ? error.message : 'قد يكون الإعلان قد حُذف أو لا يزال قيد المراجعة.'}
          </p>
          <Link to="/search" className="btn-gold inline-flex items-center gap-2 rounded-xl px-6 py-3 mt-6 font-display text-sm font-bold">
            <ArrowRight className="h-4 w-4" />
            <span>العودة لتصفح الإعلانات</span>
          </Link>
        </div>
      </div>
    );
  }

  const visual = resolveCategoryVisual(
    ad.categoryNameAr ?? ad.categoryLabel,
    ad.categoryNameEn ?? null,
    ad.categorySlug ?? null
  );
  const isOwner = Boolean(user && ad.seller_id === user.id);
  const canEditPending = isOwner && ad.status === 'pending';
  const fav = isFavorite(ad.id);

  const handleStatus = async (status: ListingStatus) => {
    setBusy(true);
    setActionError(null);
    setActionMessage(null);
    try {
      await updateAdStatus(ad.id, status);
      setActionMessage(`تم تحديث حالة الإعلان إلى: ${LISTING_STATUS_LABELS[status]}`);
      await invalidateListingQueries(queryClient, { adId: id });
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'تعذر تحديث الحالة.');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الإعلان؟')) return;
    setBusy(true);
    setActionError(null);
    try {
      await deleteAd(ad.id);
      await invalidateListingQueries(queryClient, { adId: id, removeAdDetail: true });
      navigate(isAdmin ? '/admin' : '/profile');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'تعذر حذف الإعلان.');
      setBusy(false);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setActionMessage('تم نسخ رابط الإعلان.');
    } catch {
      setActionMessage('انسخ الرابط من شريط العنوان لمشاركة الإعلان.');
    }
  };

  return (
    <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-up">
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2 text-sm font-semibold text-navy-900 hover:border-gold-400"
        >
          <ArrowRight className="h-4 w-4" />
          <span>رجوع</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleFavorite(ad.id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-sm font-semibold text-navy-900 hover:border-red-300"
          >
            <Heart className={`h-4 w-4 ${fav ? 'fill-red-500 text-red-500' : 'text-red-500'}`} />
            <span>{fav ? 'في المفضلة' : 'حفظ'}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-sm font-semibold text-navy-900 hover:border-gold-400"
          >
            <Share2 className="h-4 w-4 text-emeraldBrand-700" />
            <span>مشاركة</span>
          </button>
        </div>
      </div>

      {actionMessage && (
        <div className="mb-4 rounded-xl border border-emeraldBrand-500/30 bg-emeraldBrand-50 px-4 py-3 text-sm font-medium text-emeraldBrand-900">
          {actionMessage}
        </div>
      )}
      {actionError && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {actionError}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-8 space-y-5">
          <div className={`relative overflow-hidden rounded-[26px] bg-gradient-to-br ${visual.accentBg} h-[280px] sm:h-[340px] flex items-center justify-center border border-slate-200/70 shadow-card`}>
            <CategoryArtwork visualKey={visual.key} className="h-36 w-36 drop-shadow-lg" />
            <span
              className={`absolute top-4 right-4 rounded-full px-3.5 py-1 text-xs font-display font-bold shadow ${
                ad.status === 'active'
                  ? 'bg-emeraldBrand-700 text-white'
                  : ad.status === 'pending'
                  ? 'bg-gold-500 text-navy-900'
                  : 'bg-slate-700 text-white'
              }`}
            >
              {LISTING_STATUS_LABELS[ad.status]}
            </span>
          </div>

          <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6">
            <h1 className="font-display font-black text-2xl sm:text-3xl text-navy-900 leading-snug">
              {ad.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-gold-600" />
                {ad.city || 'السودان'}
              </span>
              {ad.categoryLabel && (
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="h-4 w-4 text-emeraldBrand-700" />
                  {ad.categoryLabel}
                </span>
              )}
              {ad.created_at && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-slate-400" />
                  {new Date(ad.created_at).toLocaleDateString('ar-SD')}
                </span>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-canvas-border">
              <h2 className="font-display font-bold text-base text-navy-900 mb-2">الوصف والتفاصيل</h2>
              <p className="text-[15px] leading-8 text-slate-700 whitespace-pre-line">
                {ad.description || 'لا يوجد وصف إضافي لهذا الإعلان.'}
              </p>
            </div>
          </div>
        </div>

        {/* Side Summary & Actions */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-[24px] bg-gradient-to-b from-navy-900 to-navy-950 p-6 text-white shadow-card border border-gold-500/30">
            <div className="text-xs font-semibold text-gold-300">السعر المطلوب</div>
            <div className="mt-1 font-display font-black text-3xl text-gold-400 tabular-nums">
              {formatPrice(ad.price, ad.currency)}
            </div>
            <p className="mt-3 text-xs text-white/70 leading-relaxed">
              تُعرض الإعلانات النشطة مباشرةً وفق سياسات RLS المعتمدة في منصة سُوقنا.
            </p>
          </div>

          {canEditPending && (
            <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-5 space-y-3">
              <h3 className="font-display font-bold text-sm text-navy-900">إدارة إعلانك المعلّق</h3>
              <Link
                to={`/ads/${encodeURIComponent(ad.id)}/edit`}
                className="btn-gold w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-display font-bold"
              >
                <Edit3 className="h-4 w-4" />
                <span>تعديل الإعلان</span>
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={handleDelete}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                <span>حذف الإعلان</span>
              </button>
            </div>
          )}

          {isAdmin && (
            <div className="rounded-[24px] bg-white border border-gold-400/50 shadow-card p-5 space-y-2.5">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-gold-700 mb-1">
                <Shield className="h-4 w-4" />
                <span>أدوات الإشراف (is_admin)</span>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatus('active')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emeraldBrand-700 py-2.5 text-sm font-bold text-white hover:bg-emeraldBrand-800 disabled:opacity-60"
              >
                <Check className="h-4 w-4" />
                <span>تفعيل ونشر</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatus('hidden')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-bold text-navy-900 hover:bg-slate-100 disabled:opacity-60"
              >
                <EyeOff className="h-4 w-4" />
                <span>إخفاء الإعلان</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleDelete}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                <span>حذف نهائي</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

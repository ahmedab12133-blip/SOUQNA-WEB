import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, EyeOff, RefreshCw, Shield, Trash2, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { formatCompactPrice } from '../lib/currency';
import { invalidateListingQueries } from '../lib/queryInvalidation';
import {
  deleteAd,
  fetchAdminDashboard,
  updateAdStatus,
} from '../services/marketplaceApi';
import {
  LISTING_STATUS_LABELS,
  type ListingStatus,
  type MainCategory,
} from '../types/marketplace';

interface AdminDashboardPageProps {
  categories: MainCategory[];
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ categories }) => {
  const queryClient = useQueryClient();
  const { user, isAdmin, isLoading: authLoading } = useAuth();
  const [tab, setTab] = useState<'ads' | 'users'>('ads');
  const [notice, setNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['admin_dashboard', user?.id, categories.length],
    queryFn: () => fetchAdminDashboard(categories),
    enabled: Boolean(user && isAdmin),
  });

  if (!authLoading && (!user || !isAdmin)) {
    return (
      <div className="max-w-[600px] mx-auto px-4 py-14 text-center">
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-10">
          <Shield className="h-12 w-12 text-gold-600 mx-auto mb-3" />
          <h1 className="font-display font-black text-2xl text-navy-900">صلاحية الإدارة مطلوبة</h1>
          <p className="mt-2 text-sm text-slate-600">
            هذه الصفحة محمية عبر دالة <code className="font-mono text-xs bg-canvas-tile px-1.5 py-0.5 rounded">public.is_admin()</code> وسياسات RLS.
          </p>
          <Link to="/" className="btn-gold inline-flex items-center justify-center rounded-xl px-6 py-2.5 mt-6 font-display text-sm font-bold">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (adId: string, status: ListingStatus) => {
    setBusyId(adId);
    setNotice(null);
    setErrorMsg(null);
    try {
      await updateAdStatus(adId, status);
      setNotice(`تم تحديث حالة الإعلان إلى: ${LISTING_STATUS_LABELS[status]}`);
      await invalidateListingQueries(queryClient, { adId });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر تحديث الإعلان.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (adId: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الإعلان؟')) return;
    setBusyId(adId);
    setNotice(null);
    setErrorMsg(null);
    try {
      await deleteAd(adId);
      setNotice('تم حذف الإعلان.');
      await invalidateListingQueries(queryClient, { adId, removeAdDetail: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حذف الإعلان.');
    } finally {
      setBusyId(null);
    }
  };

  const summary = data?.summary;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="font-display font-black text-2xl sm:text-3xl text-navy-900 flex items-center gap-2.5">
          <Shield className="h-7 w-7 text-gold-600" />
          <span>لوحة الإدارة (is_admin)</span>
        </h1>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-2 text-sm font-bold text-navy-900 hover:border-gold-400"
        >
          <RefreshCw className="h-4 w-4" />
          <span>تحديث البيانات</span>
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-navy-900 text-white p-5 border border-gold-500/30">
          <div className="text-xs text-white/70">إجمالي الإعلانات</div>
          <div className="mt-1 font-display font-black text-3xl text-gold-400 tabular-nums">
            {summary?.totalAds ?? 0}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-card">
          <div className="text-xs text-slate-500">إعلانات نشطة</div>
          <div className="mt-1 font-display font-black text-3xl text-emeraldBrand-700 tabular-nums">
            {summary?.activeAds ?? 0}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-card">
          <div className="text-xs text-slate-500">قيد المراجعة</div>
          <div className="mt-1 font-display font-black text-3xl text-gold-600 tabular-nums">
            {summary?.pendingAds ?? 0}
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-card">
          <div className="text-xs text-slate-500">المستخدمون</div>
          <div className="mt-1 font-display font-black text-3xl text-navy-900 tabular-nums">
            {summary?.totalUsers ?? 0}
          </div>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl bg-emeraldBrand-50 border border-emeraldBrand-500/30 px-4 py-3 text-sm font-medium text-emeraldBrand-900">
          {notice}
        </div>
      )}
      {(errorMsg || error) && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800">
          {errorMsg || (error instanceof Error ? error.message : 'تعذر تحميل لوحة الإدارة.')}
        </div>
      )}

      {/* Tabs */}
      <div className="inline-flex rounded-xl bg-white p-1 border border-slate-200">
        <button
          type="button"
          onClick={() => setTab('ads')}
          className={`rounded-lg px-5 py-2 text-sm font-display font-bold transition ${
            tab === 'ads' ? 'bg-navy-900 text-gold-300' : 'text-slate-600'
          }`}
        >
          الإعلانات ({data?.ads.length ?? 0})
        </button>
        <button
          type="button"
          onClick={() => setTab('users')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-sm font-display font-bold transition ${
            tab === 'users' ? 'bg-navy-900 text-gold-300' : 'text-slate-600'
          }`}
        >
          <Users className="h-4 w-4" />
          <span>المستخدمون ({data?.users.length ?? 0})</span>
        </button>
      </div>

      {isLoading ? (
        <div className="h-[300px] rounded-[24px] bg-white animate-pulse border border-canvas-border" />
      ) : tab === 'ads' ? (
        <div className="space-y-3">
          {(data?.ads ?? []).map((ad) => (
            <div
              key={ad.id}
              className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link
                    to={`/ads/${encodeURIComponent(ad.id)}`}
                    className="font-display font-extrabold text-[15px] text-navy-900 hover:text-emeraldBrand-700"
                  >
                    {ad.title}
                  </Link>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      ad.status === 'active'
                        ? 'bg-emeraldBrand-100 text-emeraldBrand-900'
                        : ad.status === 'pending'
                        ? 'bg-gold-100 text-gold-700'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {LISTING_STATUS_LABELS[ad.status]}
                  </span>
                </div>
                <div className="mt-1 text-xs text-slate-500 flex flex-wrap gap-3">
                  <span className="font-display font-bold text-emeraldBrand-700 tabular-nums">
                    {formatCompactPrice(ad.price, ad.currency)}
                  </span>
                  <span>{ad.city || 'السودان'}</span>
                  {ad.categoryLabel && <span>{ad.categoryLabel}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={busyId === ad.id}
                  onClick={() => handleStatusChange(ad.id, 'active')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emeraldBrand-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-emeraldBrand-800 disabled:opacity-60"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>تفعيل</span>
                </button>
                <button
                  type="button"
                  disabled={busyId === ad.id}
                  onClick={() => handleStatusChange(ad.id, 'hidden')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-navy-900 hover:bg-slate-100 disabled:opacity-60"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>إخفاء</span>
                </button>
                <button
                  type="button"
                  disabled={busyId === ad.id}
                  onClick={() => handleDelete(ad.id)}
                  aria-label="حذف الإعلان"
                  className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 h-9 w-9 text-red-700 hover:bg-red-100 disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {(data?.users ?? []).map((u) => (
            <div key={u.user_id} className="rounded-2xl bg-white border border-slate-200/80 shadow-card p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-navy-900">{u.full_name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    u.isAdmin ? 'bg-gold-100 text-gold-700' : 'bg-canvas-tile text-slate-600'
                  }`}
                >
                  {u.isAdmin ? 'admin' : u.roles[0] || 'user'}
                </span>
              </div>
              {u.phone && <div className="mt-1 text-xs text-slate-500">{u.phone}</div>}
              <div className="mt-1.5 text-[11px] text-slate-400 font-mono truncate">{u.user_id}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

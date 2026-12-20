import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { Loader2, PlusCircle, Save } from 'lucide-react';
import { ConnectionNotice } from '../components/ConnectionNotice';
import { useAuth } from '../context/AuthContext';
import { SUDAN_CITIES } from '../data/cities';
import { invalidateListingQueries } from '../lib/queryInvalidation';
import { createAd, fetchAdById, updatePendingAd } from '../services/marketplaceApi';
import { supabaseConfigStatus } from '../lib/supabase';
import type { MainCategory } from '../types/marketplace';

interface AdFormPageProps {
  categories: MainCategory[];
}

export const AdFormPage: React.FC<AdFormPageProps> = ({ categories }) => {
  const { id } = useParams<{ id?: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, isLoading: authLoading } = useAuth();

  const [mainCatId, setMainCatId] = useState('');
  const [subCatId, setSubCatId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [city, setCity] = useState(SUDAN_CITIES[0] as string);
  const [loadingExisting, setLoadingExisting] = useState(isEditing);
  const [editDeniedReason, setEditDeniedReason] = useState<string | null>(null);
  const [canReturnToAd, setCanReturnToAd] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedMain = useMemo(
    () => categories.find((c) => c.id === mainCatId) ?? null,
    [categories, mainCatId]
  );

  useEffect(() => {
    if (!isEditing || !id || authLoading) return;
    if (!user) {
      setLoadingExisting(false);
      return;
    }
    let active = true;
    setLoadingExisting(true);
    setEditDeniedReason(null);
    setCanReturnToAd(false);
    fetchAdById(id, categories)
      .then((ad) => {
        if (!active) return;
        if (!ad) {
          setEditDeniedReason('الإعلان غير موجود أو لا يمكنك الوصول إليه وفق صلاحيات RLS.');
          return;
        }
        setCanReturnToAd(true);
        if (ad.seller_id !== user.id) {
          setEditDeniedReason('غير مصرح لك بتعديل هذا الإعلان لأنك لست صاحب الإعلان.');
          return;
        }
        if (ad.status !== 'pending') {
          setEditDeniedReason(
            'لا يمكن تعديل هذا الإعلان لأن حالته الحالية ليست «قيد المراجعة» (pending). يُسمح بتعديل الإعلانات المعلّقة فقط.'
          );
          return;
        }
        setTitle(ad.title);
        setDescription(ad.description);
        setPrice(ad.price !== null ? String(ad.price) : '');
        setCity(ad.city || SUDAN_CITIES[0]);
        if (ad.category_id) {
          const parentMain = categories.find(
            (m) => m.id === ad.category_id || m.subCategories.some((s) => s.id === ad.category_id)
          );
          if (parentMain) {
            setMainCatId(parentMain.id);
            if (parentMain.id !== ad.category_id) {
              setSubCatId(ad.category_id);
            }
          }
        }
      })
      .catch((err) => {
        if (active) setEditDeniedReason(err instanceof Error ? err.message : 'تعذر تحميل بيانات الإعلان.');
      })
      .finally(() => {
        if (active) setLoadingExisting(false);
      });
    return () => {
      active = false;
    };
  }, [isEditing, id, categories, user, authLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user) {
      setError('يرجى تسجيل الدخول لإضافة أو تعديل إعلان.');
      return;
    }
    const finalCategoryId = subCatId || mainCatId;
    if (!finalCategoryId) {
      setError('يرجى اختيار القسم الرئيسي (والفرعي إن وجد).');
      return;
    }
    if (title.trim().length < 3) {
      setError('يرجى كتابة عنوان واضح للإعلان (3 أحرف على الأقل).');
      return;
    }
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setError('يرجى إدخال سعر صحيح بالجنيه السوداني.');
      return;
    }

    if (isEditing && editDeniedReason) {
      setError(editDeniedReason);
      return;
    }

    setSubmitting(true);
    try {
      const draft = {
        category_id: finalCategoryId,
        title: title.trim(),
        description: description.trim(),
        price: numericPrice,
        currency: 'SDG',
        city: city.trim(),
      };
      const saved =
        isEditing && id
          ? await updatePendingAd(id, user.id, draft, categories)
          : await createAd(draft, user.id, categories);

      await invalidateListingQueries(queryClient, { adId: saved.id });
      navigate(`/ads/${encodeURIComponent(saved.id)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'تعذر حفظ الإعلان.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!authLoading && !user) {
    return (
      <div className="max-w-[640px] mx-auto px-4 py-14 text-center animate-fade-up">
        <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-8 sm:p-10">
          <h1 className="font-display font-black text-2xl text-navy-900">سجّل دخولك لإضافة إعلانك</h1>
          <p className="mt-2 text-sm text-slate-600">
            للحفاظ على جودة المنصة وسياسات الأمان (RLS)، يتطلب نشر الإعلان تسجيل الدخول بحساب سُوقنا.
          </p>
          <Link to="/auth" className="btn-gold inline-flex items-center justify-center rounded-xl px-7 py-3 mt-6 font-display text-sm font-extrabold">
            تسجيل الدخول / إنشاء حساب
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[780px] mx-auto px-4 sm:px-6 py-8 animate-fade-up">
      <h1 className="font-display font-black text-2xl sm:text-3xl text-navy-900 flex items-center gap-2.5 mb-2">
        <span className="section-dash" />
        <span>{isEditing ? 'تعديل الإعلان المعلّق' : 'إضافة إعلان جديد'}</span>
      </h1>
      <p className="text-sm text-slate-600 mb-6">
        يُحفظ الإعلان الجديد بعملة الجنيه السوداني (SDG / ج.س) وبحالة قيد المراجعة (pending) وفق سياسات المنصة.
      </p>

      <div className="mb-4">
        <ConnectionNotice />
      </div>

      {isEditing && editDeniedReason ? (
        <div className="rounded-[24px] bg-white border border-red-200 shadow-card p-8 text-center">
          <h2 className="font-display font-black text-xl text-navy-900">غير مسموح بتعديل هذا الإعلان</h2>
          <p className="mt-2 text-sm text-red-800">{editDeniedReason}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {canReturnToAd && id && (
              <Link
                to={`/ads/${encodeURIComponent(id)}`}
                className="btn-gold inline-flex items-center justify-center rounded-xl px-6 py-2.5 font-display text-sm font-bold"
              >
                عرض الإعلان
              </Link>
            )}
            <Link
              to="/profile"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-2.5 font-display text-sm font-bold text-navy-900 hover:border-gold-400"
            >
              العودة إلى إعلاناتي
            </Link>
          </div>
        </div>
      ) : loadingExisting ? (
        <div className="h-[360px] rounded-[24px] bg-white animate-pulse border border-canvas-border" />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="rounded-[24px] bg-white border border-slate-200/80 shadow-card p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">القسم الرئيسي *</label>
              <select
                value={mainCatId}
                onChange={(e) => {
                  setMainCatId(e.target.value);
                  setSubCatId('');
                }}
                required
                className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                <option value="">اختر القسم الرئيسي</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name_ar}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">القسم الفرعي</label>
              <select
                value={subCatId}
                onChange={(e) => setSubCatId(e.target.value)}
                disabled={!selectedMain || selectedMain.subCategories.length === 0}
                className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50"
              >
                <option value="">اختر القسم الفرعي (اختياري)</option>
                {(selectedMain?.subCategories ?? []).map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name_ar}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">عنوان الإعلان *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: تويوتا كورولا 2020 بحالة ممتازة"
              className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile px-4 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">السعر (ج.س / SDG) *</label>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="مثال: 450000"
                className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile px-4 text-sm tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1.5">المدينة *</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="h-12 w-full rounded-xl border border-slate-200 bg-canvas-tile px-3.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
              >
                {SUDAN_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1.5">وصف الإعلان *</label>
            <textarea
              required
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="اكتب كافة التفاصيل المهمة حول المنتج أو الخدمة، الحالة، وطريقة التواصل..."
              className="w-full rounded-xl border border-slate-200 bg-canvas-tile p-4 text-sm leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-400"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || supabaseConfigStatus.kind !== 'valid'}
            className="btn-gold w-full h-12 inline-flex items-center justify-center gap-2 rounded-xl font-display text-[15px] font-extrabold shadow-gold disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isEditing ? (
              <Save className="h-5 w-5" />
            ) : (
              <PlusCircle className="h-5 w-5" />
            )}
            <span>{isEditing ? 'حفظ التعديلات' : 'إرسال الإعلان للمراجعة'}</span>
          </button>
        </form>
      )}
    </div>
  );
};
